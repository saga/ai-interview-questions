# Prompt Engineering 与 PromptOps

Prompt Engineering 是设计模型输入指令、示例和输出约束的方法；PromptOps 则把这些内容当作需要版本管理、测试和发布的工程资产。复杂系统中，Prompt 不是临时写在代码里的字符串，而是影响行为的可追溯配置。

## 一个有效 Prompt 包含什么

清晰的任务目标、必要上下文、输入格式、约束、示例和输出合同。对工具型任务，还要说明何时调用工具、何时停止，以及哪些输入属于不可信内容。

Few-shot 示例能展示期望格式和边界，但也可能引入偏差。示例要代表实际输入分布，避免只覆盖容易样本。

## PromptOps 的基本做法

Prompt 应有版本号、变更记录和回归集。发布时比较关键任务的成功率、格式正确率、拒答行为、成本和延迟。模型升级后也要重跑 Prompt 回归，因为相同模板在不同模型上可能产生不同结果。

## 不要把 Prompt 当程序控制

自然语言约束不能替代参数校验、数据库事务和权限系统。Prompt 可以告诉模型“只查询当前用户的数据”，但服务端仍要根据认证身份执行过滤。

## 自测

1. Prompt 中哪些内容能帮助模型理解任务合同？
2. PromptOps 为什么需要版本化和回归测试？
3. 为什么 Prompt 不能替代服务端权限检查？

## 参考资料

- [Anthropic: Prompt Engineering](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)
- [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [PromptBench](https://arxiv.org/abs/2306.04528)

## 一个 Prompt 变更怎样做回归

假设原提示要求模型“生成一份数据库迁移计划”，新提示再加上“说明锁表风险、回滚窗口和数据校验”。这次修改应该重点检查迁移计划是否真的补上了这些内容，而不是只看模型回答是否更长。

建立一组固定输入，至少覆盖普通表、小表、大表、存在长事务的表和跨版本升级。保存每个样本的 Prompt 版本、模型版本、输出结构和分项评分。若新提示让普通表计划更完整，却让大表方案漏掉分批回填，就不能只凭平均分提升宣布成功。

对提示中的每条要求，尽量映射到可检查的输出字段或验收条件。安全、授权和生产副作用应由代码或策略系统验证，不能只靠 Prompt 里一句“务必安全”。

## Few-shot 示例的副作用

示例能帮助模型理解输出格式，但也会带入示例中的默认假设。若所有样例都以 PostgreSQL 为目标，模型可能把 PostgreSQL 专属命令错误应用到 Oracle 或 Snowflake。示例应覆盖代表性差异，并明确哪些部分是格式示例、哪些部分是可迁移规则。

