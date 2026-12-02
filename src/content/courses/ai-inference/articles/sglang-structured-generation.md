# SGLang：结构化生成与受约束解码

业务系统通常不希望模型“差不多输出一个 JSON”。下游程序需要字段、类型和枚举值稳定，否则一次多余的解释文字就可能让解析失败。只在 prompt 里写“请严格输出 JSON”，仍然是在要求模型尽量遵守自然语言指令。

受约束解码（Constrained Decoding）把格式要求带入 token 生成过程。运行时根据 JSON Schema、正则表达式或文法构建约束状态；每生成一个 token，就更新当前状态，并屏蔽会让输出违反约束的候选 token。模型仍然在做生成，只是可选 token 集合受到限制。

## 一个具体例子

假设模型需要返回：

`{"order_id":"A-100","amount":120.5,"reason":"duplicate"}`

应用可以定义 JSON Schema，要求 order_id 是字符串、amount 是数字、reason 只能取 duplicate、damaged 或 late_delivery。生成过程中，约束后端会限制语法结构、字段类型和枚举范围。SGLang 文档支持 JSON Schema、正则和 EBNF 等约束形式；当前文档列出 XGrammar、Outlines 和 Llguidance 等 grammar backend，具体支持范围应以部署版本为准。

## 约束后端做了什么

可以把 JSON 约束理解为一个状态机。当前状态决定接下来允许出现什么字符或 token：对象开始后允许字段名；字段名后要求冒号；字符串字段要求合法字符串结束；数字字段则允许数字格式。运行时需要把 token 与约束状态结合，判断一个 token 是否仍可能形成合法输出。

这里有个容易忽略的地方：模型 token 不一定与 JSON 字符一一对应。一个 token 可能包含多个字符，甚至跨越语法边界。因此约束后端必须处理 token 与 grammar 状态之间的映射，而不是简单地逐字符过滤。

## 语法正确不代表业务正确

Schema 能保证 amount 是数字，却不能证明金额来自订单系统；能保证 reason 是合法枚举，却不能证明订单真的重复；能生成一个合法的 approved 状态，也不能证明审批已经发生。

因此结构化生成后仍要经过服务端校验：

1. 解析 JSON，确认结构和字段类型；
2. 对照权威数据检查实体是否存在、是否属于当前用户；
3. 执行业务规则，例如金额上限、状态迁移和权限校验；
4. 只有校验通过，才允许后续工具或业务操作执行。

不要把模型生成的字段直接当作授权依据。

## 约束也有成本与失败路径

复杂 Schema 可能需要编译或构造 grammar，首次请求可能比后续请求慢。过于严格的约束还可能让模型难以表达正确答案，或者因为 Schema 本身不完整而无法生成。应分别测试冷启动与热请求、简单和复杂结构、空值、嵌套数组、特殊字符以及工具调用格式。

发生约束失败时，系统应返回可诊断的错误，并记录 schema 版本和 grammar backend。不要悄悄退回无约束文本，否则下游会误以为输出仍然满足合同。

## 自测

1. 受约束解码与生成后 JSON 修复的区别在哪里？
2. 为什么 Schema 校验通过仍不能证明订单属于当前用户？
3. 为什么一个 token 可能跨越多个 JSON 字符，增加约束解码实现难度？


## 参考资料

- [SGLang Documentation](https://docs.sglang.ai/)
- [SGLang: Efficient Execution of Structured Language Model Programs](https://arxiv.org/abs/2312.07104)
- [PD Disaggregation](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/pd_disaggregation.mdx)
- [SGLang Structured Outputs](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/structured_outputs.mdx)
