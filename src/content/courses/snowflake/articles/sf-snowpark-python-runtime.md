# Snowpark Python Runtime 与依赖管理

开发人员在本地使用最新版本的 pandas 和自定义库，Snowpark Procedure 部署后却无法导入依赖。原因通常不是 Python 代码本身，而是本地环境与 Snowflake 执行环境不同：Runtime Version、可用包、Package Policy、权限和依赖解析都需要在目标账户中验证。

## Snowpark 不是把本地脚本原样上传

Snowpark Python 可以在 Snowflake 执行环境中构建 DataFrame 操作、UDF 和 Stored Procedure。DataFrame 操作通常会转换为 Snowflake 可执行的查询计划；Python Handler 则在受支持的运行环境中执行。两者的计算边界不同，不能把本地 pandas 脚本的内存和文件访问假设直接带进 Snowflake。

开发前应决定逻辑适合 SQL/DataFrame 运算，还是确实需要 Python Handler。把大量数据拉回客户端处理，可能增加网络传输和内存压力；在 Handler 中逐行执行复杂逻辑，也可能降低可扩展性。

## Runtime 与包版本

创建 UDF 或 Procedure 时，应明确 Python Runtime Version 和 Packages。包是否可用、版本是否兼容、是否受到 Package Policy 限制，都需要在目标账户确认。不能因为开发机可以 pip install，就假定 Snowflake 运行环境可以访问任意 PyPI 包。

对私有包、内部依赖或需要外部资源的代码，应确认支持的分发方式、Artifact Repository 或其他受支持机制。不要在生产执行时动态从任意公网安装依赖，也不要把凭证放在包配置或源码中。

## 依赖可复现性

把依赖清单、版本、代码 Commit 和 Runtime Version 纳入发布记录。对关键包尽量固定版本，避免一次无关升级改变解析结果或运行行为。依赖升级应先在候选环境验证导入、执行结果、性能和安全影响，再进入生产。

## 案例：开发环境通过，生产 Procedure 导入失败

本地测试使用了一个新版本的数据处理包，部署后 Snowflake 报告包不可用。正确排查顺序是：确认 Procedure 声明的 Runtime Version；检查目标账户可用包和版本；检查 Package Policy；确认包名和版本声明；最后用最小 Handler 做导入验证。不要把整个环境升级到最新包来试错，因为这可能影响其他生产任务。

## 发布前验证

1. 在目标账户确认 Runtime Version 和包可用性；
2. 执行最小导入和函数调用测试；
3. 使用代表性数据运行核心转换；
4. 对比本地与 Snowflake 输出，包括 NULL、Decimal、Timestamp 和时区行为；
5. 检查运行日志、资源消耗和异常路径；
6. 将依赖变更纳入代码评审和发布流程。

## 场景分析

Python UDF 在开发环境可运行，部署到 Snowflake 后因依赖版本和包可用性失败。应固定依赖版本，检查 Snowflake 支持的运行时与包来源，确认代码是否依赖本地文件、系统库或不允许的网络访问。将构建依赖、函数定义和测试数据版本一起纳入发布记录，避免仅凭开发机成功判断生产可用。

## 自测

1. 是否明确区分客户端计算和 Snowflake 执行端计算？
2. Runtime 与依赖版本是否在目标账户验证？
3. 是否固定依赖并记录代码版本？
4. 是否避免生产运行时任意公网安装？

## 参考资料

- [Snowpark Python Overview](https://docs.snowflake.com/en/developer-guide/snowpark/python/index)
- [Python Packages](https://docs.snowflake.com/en/developer-guide/udf/python/udf-python-packages)
