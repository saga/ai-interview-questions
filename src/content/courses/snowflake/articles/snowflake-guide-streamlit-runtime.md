# Streamlit Warehouse Runtime 与 Container Runtime：实例和身份边界

## 多个人同时打开应用，彼此会不会看到对方的状态？

假设一个运营看板允许员工按地区筛选订单。小林选了“东京”，几秒后小周打开同一个看板，却发现页面也显示“东京”。这时不能直接断定是 SQL 缓存出了问题：要先弄清楚应用是给每位访问者单独启动一份，还是让所有人连接同一个长期运行的应用进程。

Snowflake 的 Streamlit 应用有两种运行环境（Runtime）：**Warehouse Runtime** 和 **Container Runtime**。它们都会运行 Streamlit 页面，也都能执行 SQL；关键区别在于应用实例如何创建、计算资源在哪里，以及多位访问者是否共用进程内的对象和缓存。

## 两种运行环境：每个人一份，还是大家共用一份？

Warehouse Runtime 会按访问者创建个人应用实例。应用代码运行在 Virtual Warehouse（虚拟仓库）上，每位访问者有自己的应用执行环境，彼此不共用磁盘、内存和计算资源，也不能跨访问者共享 Streamlit 缓存。代价是打开应用时可能需要为该访问者启动实例，等待时间通常更长。

Container Runtime 则启动一个长期运行的应用实例，让多位访问者同时连接。应用代码运行在 Snowpark Container Services 的 Compute Pool（计算池）中；应用发出的 SQL 仍由单独指定的 Virtual Warehouse 执行。因为访问者共用同一个应用进程，磁盘、内存和计算资源也会共享。它支持跨会话缓存，但开发者必须明确哪些数据可以共享。

| 比较项 | Warehouse Runtime | Container Runtime |
| --- | --- | --- |
| 应用代码运行位置 | Virtual Warehouse | Snowpark Container Services Compute Pool |
| 访问者与应用实例 | 每位访问者有自己的实例 | 多位访问者共用一个长期运行的实例 |
| 应用进程中的内存和文件 | 访问者之间不共享 | 访问者之间共享 |
| Streamlit 缓存 | 不跨访问者共享 | 可以跨访问者共享 |
| SQL 使用的计算资源 | 默认与应用代码使用同一 Warehouse；代码可以切换 | 由 QUERY_WAREHOUSE 指定，与运行 Python 代码的 Compute Pool 分开 |
| 依赖管理 | 使用 Snowflake Conda Channel 中支持的包 | 可以使用外部 Python 包索引，依赖管理方式更灵活 |

可以把两者理解为两种部署方式：Warehouse Runtime 更接近“每位用户启动一份独立应用”；Container Runtime 更接近“部署一份服务，所有用户访问这份服务”。后者启动后可以复用进程和缓存，但也因此需要认真处理并发和用户数据隔离。

## Container Runtime 中，哪些状态会被所有访问者共用？

在 Container Runtime 中，每位访问者仍然有自己的 Streamlit 会话。页面交互状态应放在 `st.session_state` 中，例如当前用户选中的地区、展开的筛选面板或表单输入值。

真正需要小心的是**模块级共享对象和缓存**。例如，应用导入一个 Python 模块时，该模块在全局范围创建了一个字典，想用它记住“当前选中的客户”。在共享进程中，这个字典可能被多个访问者同时读写。小林刚把客户改成 A，小周的请求就可能读到同一个字典里的值。问题不是 SQL 一定返回错数据，而是应用把本应属于某个会话的状态放进了多人共用的对象。

会话状态应明确放在当前访问者的会话中：

```python
import streamlit as st

if "region" not in st.session_state:
    st.session_state["region"] = "ALL"

region = st.selectbox(
    "地区",
    ["ALL", "Tokyo", "Osaka"],
    key="region",
)
```

这段代码把地区筛选保存到当前 Streamlit 会话，而不是应用进程里的全局变量。它解决的是页面状态串用问题；它本身并不负责判断用户有没有权查看某个地区的数据。

## 缓存可以共享，但缓存结果必须适合共享

Container Runtime 支持跨访问者复用缓存。适合放入共享缓存的内容包括公开的维度表、与用户身份无关的静态配置，或所有访问者看到都相同的汇总结果。

风险出现在缓存结果实际上依赖用户身份、租户或权限，却没有把这些条件纳入缓存范围。例如，查询结果是按租户过滤的，但缓存函数只接收一个日期参数。两个租户传入相同日期时，缓存系统可能认为它们请求的是同一份结果。后一位访问者就可能拿到前一位访问者的缓存结果。

设计缓存时需要回答两个问题：

1. 这份数据是否允许所有访问者看到？如果允许，才适合使用共享缓存。
2. 如果结果会随用户、租户、角色或权限变化，这些条件是否被纳入缓存键？使用受限调用者权限的连接时，还要按 Snowflake 文档要求采用会话级缓存范围。

不要为了提高命中率而删除租户或身份条件。一次错误的缓存复用，可能不只是页面筛选显示错误，还可能造成跨租户数据泄露。

## 页面隐藏了数据，不代表数据库拒绝了访问

`st.session_state` 管理的是当前会话的交互状态；缓存控制的是结果能否复用。这两者都不是数据库授权机制。

假设用户 A 只能看东京地区的订单，用户 B 只能看大阪地区的订单。即使页面为两个人分别保存了筛选条件，SQL 查询仍然必须在数据库侧受到正确的角色权限、行访问策略或受限调用者权限约束。不能只依赖 Python 代码隐藏按钮，或在页面上默认选中某个地区。

两种 Runtime 都需要验证数据库实际执行查询时使用的身份和权限。Warehouse Runtime 的个人应用实例不代表数据权限自动正确；Container Runtime 的共享进程也不意味着所有 SQL 都只能看到同一批数据。应把“应用状态是否隔离”和“数据库查询是否授权”作为两个独立问题测试。

## 资源配置也不同：应用代码在哪里运行，SQL 就在哪里执行吗？

不一定。Container Runtime 的 Python 应用运行在 Compute Pool，SQL 查询由 `QUERY_WAREHOUSE` 指定的 Virtual Warehouse 执行。Warehouse Runtime 则使用 `QUERY_WAREHOUSE` 指定运行应用代码的 Warehouse，默认也用它执行 SQL；需要时，应用代码可以切换到另一个 Warehouse。

例如，Container Runtime 的应用定义可以显式写出运行环境、计算池和查询仓库：

```sql
CREATE STREAMLIT ANALYTICS_DB.APP_SCHEMA.SALES_DASHBOARD
  FROM @ANALYTICS_DB.APP_SCHEMA.APP_STAGE
  MAIN_FILE = 'streamlit_app.py'
  QUERY_WAREHOUSE = APP_QUERY_WH
  RUNTIME_NAME = 'SYSTEM$ST_CONTAINER_RUNTIME_PY3_11'
  COMPUTE_POOL = APP_COMPUTE_POOL;
```

这里有两类计算资源：Compute Pool 运行应用代码，Warehouse 执行应用中的 SQL。创建和运行应用时，两者都要检查对应的使用权限。Warehouse Runtime 不需要为应用代码另配 Compute Pool。

生产部署时应显式指定 `RUNTIME_NAME`，不要依赖账户默认值。Snowflake 的默认 Runtime 行为可能受到行为变更包和区域可用性的影响；已有应用和不同地区的可用选项也可能不同。应以目标账户当前的官方文档和实际支持情况为准。

## 选择运行环境前，先回答这几个问题

如果应用主要用于个人分析，希望每位访问者有独立应用实例，而且依赖包需求简单，可以先评估 Warehouse Runtime。它的隔离方式直观，但每位访问者启动实例会增加启动等待。

如果应用需要长期运行、访问者较多，或者依赖外部 Python 包和服务，可以评估 Container Runtime。它能复用进程和缓存，但开发团队要负责共享对象的并发安全、缓存隔离和用户状态管理。

无论选哪一种，都应在测试环境用至少两个不同权限的账号同时访问：先让两人选择不同的地区和客户，再检查页面状态、缓存结果以及数据库实际返回的数据。只有这三处都符合预期，才能说明用户状态和数据访问边界设计正确。

## 自测

1. Warehouse Runtime 为什么会让每位访问者等待自己的应用实例启动？它换来了什么隔离？
2. Container Runtime 中，为什么导入模块时创建的共享字典不适合保存当前用户选择的客户？
3. 一个缓存函数的结果取决于租户和角色。若缓存键没有体现这些条件，可能发生什么问题？
4. 页面通过 `st.session_state` 保存了各自的地区筛选，为什么仍然需要 Snowflake 角色权限或行访问策略？
5. Container Runtime 的 Python 代码运行在 Compute Pool，为什么 SQL 查询仍然需要单独指定 Warehouse？

## 参考资料

- [Runtime environments for Streamlit apps](https://docs.snowflake.com/en/developer-guide/streamlit/app-development/runtime-environments)
- [CREATE STREAMLIT](https://docs.snowflake.com/en/sql-reference/sql/create-streamlit)
- [Add a Streamlit app](https://docs.snowflake.com/en/developer-guide/native-apps/adding-streamlit)
- [Migrating between runtime environments](https://docs.snowflake.com/en/developer-guide/streamlit/migrations-and-upgrades/runtime-migration)
- [New Streamlits default to Container Runtime](https://docs.snowflake.com/en/release-notes/bcr-bundles/2026_06/bcr-2342)
