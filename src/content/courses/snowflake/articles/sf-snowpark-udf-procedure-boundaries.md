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
## 用一笔投资组合日终处理来划分职责

假设日终作业要完成三件事：把不同来源的证券代码规范成统一格式；按账户和证券汇总风险敞口；将计算结果写入每日风险快照，并记录本批次处理状态。这三件事看起来都能用 Python 写，但它们不是同一种工作。

证券代码规范化是输入值到输出值的确定性转换，适合做成 UDF，让它能够被 SELECT、JOIN 或其他 SQL 表达式复用。汇总风险敞口属于关系型数据处理，若 SQL 已能表达清楚，直接用 SQL 往往更容易优化、审查和排错；如果转换逻辑确实需要 Python 的数据结构或库，再考虑 Snowpark DataFrame。创建快照、登记批次、检查前置条件、写入结果并更新状态，则是有顺序、有副作用的过程，更接近 Stored Procedure 的职责。

不要把“Python 能做”当成选型理由。先问逻辑是否纯函数、是否需要跨多条语句协调、是否需要写入或管理状态、是否要被 SQL 组合调用。函数越接近数据值转换，越适合 UDF；越接近工作流控制，越适合 Procedure。

## 一个实际的选择表

| 需求 | 优先考虑 | 原因与边界 |
| --- | --- | --- |
| 清洗单个代码、标准化字符串、计算一个标量 | SQL 表达式或 UDF | 输入输出明确，便于组合；避免在函数中隐藏写操作 |
| 对数百万行做过滤、Join、聚合 | SQL 或 Snowpark DataFrame | 尽量让关系运算留在 Snowflake 执行，不要把整批数据拉回客户端 |
| 检查批次、执行多步 DML、写入运行状态 | Stored Procedure | 需要显式处理步骤、异常和重试 |
| 长时间运行的 API 服务或自定义常驻进程 | 评估 Container Services 或外部服务 | 不应把函数/过程包装成长期服务 |

Snowpark DataFrame 的惰性执行尤其值得理解：构造 DataFrame 主要是在描述关系运算，真正执行通常发生在 collect、动作或写入等触发点。调试时要查看最终生成的 SQL 和 Query Profile，而不是只看 Python 代码运行了几行。

## 过程设计还要处理失败与重复执行

Stored Procedure 不会因为把多条 SQL 放在一起，就自动获得业务层面的幂等性。若作业在写入目标快照后、更新批次状态前失败，重跑可能再次写入同一批数据。常见做法是使用稳定的 batch_id，先检查该批次是否已完成，再通过 MERGE 或明确的替换策略写入，并将输入范围、代码版本、开始结束时间和结果状态记录到运行表。

权限也属于选型的一部分。Owner's Rights Procedure 可以封装受控能力，但过程以所有者权限运行时，参数校验和对象范围校验就成为安全边界；Caller’s Rights 更贴近调用者权限，却要求调用者本身拥有操作所需权限。不要用高权限过程接受任意表名、任意 SQL 或任意文件路径。

上线前至少用空输入、重复 batch_id、部分写入后失败、权限不足和大数据量五种情况测试。若无法解释失败后会留下什么状态，就还没有完成过程设计。
