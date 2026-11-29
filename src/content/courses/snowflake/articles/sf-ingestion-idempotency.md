# 数据摄取幂等、重放与重复文件控制

## 文件重试为什么会造成重复入账

上游把交易文件上传到 Stage，Snowpipe 自动加载。由于通知延迟，生产者再次上传同一文件，或者人工执行 COPY INTO 重试。管道显示加载成功，但目标表中同一批交易出现重复。

幂等（Idempotency）意味着同一输入重复处理，不会造成额外业务效果。文件加载历史能帮助管理文件处理状态，但业务层仍需要稳定业务键、批次标识和去重策略。

## 文件级与记录级幂等不同

文件名、路径、大小和校验和可以识别重复文件，但同一业务记录可能出现在不同文件中。反过来，文件名相同但内容不同也不能简单视为同一输入。应保留源批次 ID、文件路径、文件校验和、行号、业务事件 ID 和源更新时间。

## 使用暂存区与 MERGE

先将文件加载到 Raw，再按业务键和源顺序合并到目标表。MERGE 的匹配条件必须与业务唯一键一致；输入源也要先去重，否则同一目标行匹配多个源行会产生错误或不可预期结果。

~~~sql
MERGE INTO CURATED.ACCOUNTS T
USING (
  SELECT *
  FROM RAW.ACCOUNT_CHANGES
  QUALIFY ROW_NUMBER() OVER (
    PARTITION BY ACCOUNT_ID
    ORDER BY SOURCE_SEQUENCE DESC
  ) = 1
) S
ON T.ACCOUNT_ID = S.ACCOUNT_ID
WHEN MATCHED THEN UPDATE SET BALANCE = S.BALANCE
WHEN NOT MATCHED THEN INSERT (ACCOUNT_ID, BALANCE)
VALUES (S.ACCOUNT_ID, S.BALANCE);
~~~

示例仅适用于“每个账户保留最新状态”的目标模型。交易明细账不能简单按账户去重，否则会丢失合法多笔交易。

## 重放与审计

重放时使用同一批次标识，记录运行编号和处理水位。目标表更新、批次状态更新应设计成可恢复流程，避免数据已写入但批次状态未更新时再次重复写入。

## 自测

1. 相同文件重复到达与同一业务记录出现在不同文件，分别需要什么去重依据？
2. 为什么 MERGE 前要先对源数据按业务键去重？
3. 对交易明细使用账户 ID 去重会造成什么问题？

## 参考资料

- [COPY INTO Table](https://docs.snowflake.com/en/sql-reference/sql/copy-into-table)
- [Snowpipe Overview](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro)