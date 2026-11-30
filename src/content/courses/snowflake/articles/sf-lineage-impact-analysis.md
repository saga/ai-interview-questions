# 数据血缘、对象依赖与变更影响分析

## 学习目标
能把静态对象依赖、运行时访问和业务消费者信息结合起来，形成可执行的变更影响清单。

## 业务场景
交易表 POSTING_DATE 准备从字符串改成 DATE：如何确认这次变更不会破坏下游报表和风险指标？直接依赖的视图可以找到，却没有发现下游 Semantic View、报表和 Cortex Analyst 也依赖这套逻辑。上线后，部分查询失败，另一些查询仍能运行，却把时区转换后的日期映射错了。

## 静态依赖与运行时访问互补
对象依赖描述 View、Task、Procedure 等定义之间的关系；访问历史记录某段时间哪些查询实际读取了对象。静态依赖能发现尚未运行的视图，访问历史能发现动态 SQL 或临时查询路径，但历史窗口之外的消费者可能缺失。

可从 Account Usage 的 OBJECT_DEPENDENCIES 开始检查，再结合 Query History 和 Access History。查询结果需要递归展开，并核对对象类型、数据库和 Schema，不能只凭同名对象判断。

## 将技术依赖翻译成业务影响
日期列变化可能影响 Daily Posting View 的日终归属、Finance Semantic View 的月度收入、Risk Data Product 的风险窗口和 Cortex Agent 的自然语言问数。每个下游对象都要记录业务 Owner、影响、验收查询和回滚方式。批准变更的应包括受影响业务 Owner，而不只是对象 Owner。

## 变更发布流程
保存当前对象定义和数据基线；在候选 Schema 创建新对象；运行依赖对象编译检查和数据质量测试；对关键业务问题运行 Golden Query；验证 Role、Masking、Row Access Policy 和 Tag；通知消费者并提供迁移窗口；发布后观察失败查询和指标变化；保留旧版本和回滚依据。

## 盲区与常见误区
动态 SQL、外部 BI、Notebook、应用代码和第三方副本不一定都能从 Snowflake 内部依赖视图完整发现。只看直接依赖、把最近没有查询当成无人使用、只检查 SQL 能否编译，都会低估影响。

## 场景推演：生产数据中的边界与验证

假设客户风险指标的上游视图准备删除一个字段，静态对象依赖可以指出哪些视图和任务直接引用该字段，但不能单独证明哪些业务报表近期实际读取过它。变更评审应把 Object Dependencies 与 Query History、Access History 的时间窗口结合，先列出技术下游，再识别真实消费者；对没有近期访问记录的对象也要核对批处理周期和灾备任务，最后由产品 Owner 确认迁移和弃用日期。

## 自测
1. 对象依赖没有命中，但 Query History 显示 BI 工具直接查询底表，影响分析应如何处理？
2. 改列类型后 SQL 仍能执行，但财务月份归属变化，为什么编译检查不足？
3. 哪些消费者可能无法从 Snowflake 内部依赖视图完整发现？

## 参考资料
- [Object Dependencies](https://docs.snowflake.com/en/user-guide/object-dependencies)
- [Access History](https://docs.snowflake.com/en/user-guide/access-history)