# UDF、Stored Procedure 与 Snowpark 的选择

Snowflake 支持在 SQL 中调用函数、执行过程式逻辑，也支持用 Python、Java 等语言构建数据处理。它们看起来都能“写代码处理数据”，但执行契约不同。选型时先问：这段逻辑是在计算一个值，还是在组织一项工作？数据是否能用关系运算表达？是否需要写入多个对象或调用外部系统？

## UDF：把输入映射成结果

User-Defined Function 适合表达可组合到 SQL 查询中的计算。例如统一账户标识格式、解析编码字段、计算风险特征或执行确定性的业务分类。调用方把它当作表达式使用，可以在 SELECT、WHERE 等 SQL 语境中组合。

UDF 的设计重点是输入输出契约、NULL 和异常行为、确定性、性能以及可组合性。不要把多表写入、批次状态管理或复杂副作用塞进一个本应表达值转换的函数。函数可能被应用于大量行，昂贵的逐行外部调用会让成本和延迟难以预测。

## Stored Procedure：组织一组操作

Stored Procedure 适合需要按步骤执行的工作，例如创建批次记录、校验输入、运行多条 SQL、写入结果表、更新处理状态并返回执行摘要。它可以表达控制流和多语句逻辑，也更适合把操作封装成受控入口。

过程的设计重点不是“能否写循环”，而是事务边界、重入、失败恢复、权限语义和审计。明确调用者可以传入哪些参数、过程会修改哪些对象、失败时哪些写入已经发生，以及如何安全重跑。Owner's Rights 与 Caller's Rights 会影响过程执行时可使用的权限；不能因为过程能访问某张表，就默认调用者也拥有相同的直接访问权限。

## Snowpark DataFrame：程序化表达关系转换

Snowpark DataFrame 适合在 Python 或其他支持语言中组合过滤、Join、聚合和窗口等关系操作，同时让计算在 Snowflake 执行。它对复杂、可复用的数据转换或需要程序化构建查询的工程场景有价值。

但如果一个转换用清晰的 SQL 就能表达，没必要为了使用 Python 而改成 Snowpark。多一层语言运行时和依赖管理，并不会自动让查询更快或更容易维护。

## 一个实际选型例子

假设每日风险批次需要处理账户数据：账户标识规范化适合 UDF；多表关联并计算特征可用 SQL 或 Snowpark DataFrame，按复杂度、团队维护能力和性能基准选择；创建批次、校验行数、写结果、记录状态和失败原因，适合 Stored Procedure 或外部编排工具；调用外部评分 API，则需要评估 External Access Integration、网络白名单、Secret、超时、重试和数据出境约束。

## 选型时需要验证的事项

| 判断维度 | UDF | Stored Procedure | Snowpark DataFrame |
| --- | --- | --- | --- |
| 主要目的 | 计算一个值 | 编排多步操作 | 程序化关系转换 |
| 典型调用 | SQL 表达式 | CALL | DataFrame API |
| 多对象写入 | 不作为主要用途 | 适合 | 通常需配合写入逻辑 |
| 重点风险 | 逐行成本、函数行为 | 权限、重跑、部分完成 | 查询计划、依赖和可维护性 |

最终应使用代表性数据量测试执行时间、扫描量、Warehouse 消耗和失败恢复，而不是仅凭语法偏好决定。

## 场景分析

团队把一个批量客户风险计算写成 Python UDF，并在每行调用外部逻辑，结果运行时间和成本远高于预期。应先判断逻辑是否可用 SQL 表达；逐行纯计算适合 UDF，带事务控制和多步操作更适合 Stored Procedure，跨系统长时服务则应评估其他运行方式。选择前要明确执行频率、数据量、权限和副作用。

## 自测

1. 逻辑究竟是值转换，还是多步骤业务操作？
2. 是否需要管理批次、状态和失败重跑？
3. SQL 是否已经足够清楚？
4. 过程的 Rights 模式是否符合最小权限？
5. 外部调用是否有明确的网络、凭证和数据边界？

## 参考资料

- [Snowpark Python UDFs](https://docs.snowflake.com/en/developer-guide/udf/python/udf-python-introduction)
- [Python Stored Procedures](https://docs.snowflake.com/en/developer-guide/stored-procedure/python/procedure-python-introduction)
- [Snowpark Python](https://docs.snowflake.com/en/developer-guide/snowpark/python/index)
