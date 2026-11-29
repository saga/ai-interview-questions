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
