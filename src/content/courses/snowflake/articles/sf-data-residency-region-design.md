# Region 选择与数据驻留架构

## 为什么 Region 选择不是单纯的延迟优化

企业选择 Snowflake Region 时，除了用户距离，还要考虑源系统位置、数据驻留要求、跨区域共享、灾备目标、云平台服务支持和成本。选错 Region 可能让后续迁移、复制和合规评审复杂化。

## 设计维度

先识别业务用户和源数据所在区域，再确认适用法规和合同要求；检查目标 Region 的 Snowflake 功能支持；评估跨区域数据传输、复制费用和外部集成；最后定义灾备 Region 和故障切换策略。

## 账户与数据产品

不同 Region 的账户可能采用不同的安全策略、身份集成和网络路径。共享和复制前要确认对象支持范围与消费者账户条件。不要假设同一云厂商的所有 Region 都提供完全相同的功能。

## 验收

为每个数据产品记录主 Region、灾备 Region、允许消费者、跨区依据、恢复目标和外部依赖。验证应用在目标区域的连接与身份授权。

## 自测

1. 为什么 Region 决策要先于数据产品大规模发布？
2. 同一云平台不同 Region 是否一定支持相同 Snowflake 功能？
3. 跨区复制和跨区共享分别要评估哪些风险？

## 参考资料

- [Snowflake Regions](https://docs.snowflake.com/en/user-guide/intro-regions)
- [Replication Across Regions](https://docs.snowflake.com/en/user-guide/database-replication-intro)

## 区域选择后的架构约束

Region 确定后，应同步规划源系统连接、身份集成、私有网络、外部 Stage、灾备区域和数据共享路径。跨区查询可能产生传输费用，也可能触及数据驻留边界。对必须留在本地的数据，可以在本地区域发布受控数据产品，再向其他区域提供经审批的聚合结果，而不是复制所有原始表。
