# UDF、Stored Procedure 与 Snowpark 的选择

## 一个 Python 函数应该做成 UDF 还是 Procedure

开发者需要规范化账户标识、批量生成风险特征并更新目标表。UDF、Stored Procedure 和 Snowpark DataFrame 都能运行 Python，但职责不同。选择错误会造成调用方式复杂、权限边界模糊或性能难以控制。

## UDF：表达值转换

UDF 通常用于输入值到输出值的转换，适合可组合到 SQL 表达式中的逻辑。它不应承担复杂事务编排或大范围副作用。

## Stored Procedure：执行过程

Procedure 适合多步骤操作、执行 DDL/DML、管理批次和调用其他过程。需要明确 Owner's Rights/Caller's Rights 等执行权限语义，以及输入校验和错误处理。

## Snowpark DataFrame：构建数据转换

Snowpark DataFrame 提供程序化的关系运算表达方式，执行仍由 Snowflake 处理。对于简单 SQL 转换，不必为了“用 Python”而改写成 Snowpark。

## 自测

1. 字段规范化适合 UDF 还是 Procedure？为什么？
2. 多步骤更新与批次管理为什么通常由 Procedure 承担？
3. 已经能用 SQL 表达的转换，为什么不一定需要 Snowpark？

## 参考资料

- [Snowpark Python UDFs](https://docs.snowflake.com/en/developer-guide/udf/python/udf-python-introduction)
- [Python Stored Procedures](https://docs.snowflake.com/en/developer-guide/stored-procedure/python/procedure-python-introduction)
- [Snowpark Python](https://docs.snowflake.com/en/developer-guide/snowpark/python/index)