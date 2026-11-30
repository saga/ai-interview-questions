# Snowpark Python Runtime 与依赖管理

## 本地 Python 能运行，为什么 Snowflake Procedure 部署后失败

开发人员在本地使用最新 pandas 和自定义库，Snowpark Procedure 部署后却无法导入依赖。Snowflake Python Runtime、Package Policy、可用包版本和运行环境与开发机不同。部署前必须确认目标账户和 Runtime 支持情况。

## Snowpark 的执行模型

Snowpark Python 允许在 Snowflake 执行环境中用 Python 构建 DataFrame 操作、UDF 和 Stored Procedure。它不等于把本地 Python 脚本原样上传运行。数据传输、依赖安装、运行资源和执行身份都需要显式设计。

## 依赖管理

在创建 Procedure/UDF 时明确 Runtime Version 和 Packages；使用受支持的包版本；对私有包或外部依赖检查发布渠道和网络访问。不要在生产执行时动态从任意公网安装依赖。

## 验证

在目标账户中运行最小导入测试；检查包解析、权限和运行日志；使用代表性数据验证结果。将依赖锁定和代码版本纳入 Git，避免本地与生产环境漂移。

## 自测

1. 本地依赖可用为什么不保证 Snowflake Runtime 也可用？
2. Snowpark Python 与本地 Python 脚本的执行边界是什么？
3. 生产依赖为什么应固定版本并经过验证？

## 参考资料

- [Snowpark Python Overview](https://docs.snowflake.com/en/developer-guide/snowpark/python/index)
- [Python Packages](https://docs.snowflake.com/en/developer-guide/udf/python/udf-python-packages)

## 发布前的可复现性检查

将 Runtime Version、包名和版本、代码 Commit、输入数据版本写入部署记录。CI 在目标 Snowflake 环境运行导入和最小执行测试，再运行代表性数据集的结果校验。若包升级导致行为变化，应先在候选环境比较输出和运行时长，而不是在生产 Procedure 中临时安装最新依赖。
## 把运行环境写进交付物，而不是依赖开发者记忆

一个 Snowpark Python Procedure 在开发账户可以导入 pandas，并不代表生产账户会解析到相同版本。生产可复现性至少包含 Runtime Version、包名与版本、Package Policy、代码 Commit、目标账户区域和执行 Role。只记录 requirements.txt 仍然不够，因为 Snowflake 可用包集合和受控包策略可能与本地 PyPI 环境不同。

## 先验证依赖，再验证数据处理逻辑

发布流水线可以分成三个层次。第一层在目标账户检查包是否可用、版本是否符合策略；第二层创建最小 UDF/Procedure，只验证 import、运行时和基本输入输出；第三层使用固定样本数据验证业务结果、空值、边界值和异常输入。这样可以把“环境无法启动”和“算法结果错误”分开处理。

若需要私有包，应选择受支持的发布和依赖管理方式，并审查包来源、构建过程和漏洞扫描。不要在生产执行路径中临时从任意公网下载依赖，也不要把密钥写进包配置或源码。

## 运行时差异也会影响性能与故障定位

本地 Python 运行速度不能直接代表 Snowflake Handler 的性能。数据在何处处理、DataFrame 是否触发执行、是否发生不必要的数据收集、函数调用次数和输入规模都会影响实际成本。对大规模数据逐行调用 Python UDF，可能比使用原生 SQL 表达式更昂贵；把整个 DataFrame collect 到客户端，也可能带来数据传输和内存问题。

生产监控要关联 Query ID、Procedure 调用、包版本和输入批次。升级 Python Runtime 或依赖版本时，先在候选环境对比结果、执行时间和资源消耗，再逐步发布。回滚不应只恢复代码，还要恢复已验证的依赖组合。
