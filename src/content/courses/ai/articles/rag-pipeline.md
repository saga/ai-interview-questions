# RAG 流水线与 Chunking

RAG 的效果很大程度上取决于进入模型上下文的证据是否合适。Chunking 把长文档拆成可检索片段，但切得太大，搜索容易受到无关内容干扰；切得太小，定义、条件和例外可能被拆散。

## 固定长度切分不是万能方案

按 Token 数切分实现简单，也便于控制上下文大小。但它可能在句子中间、表格中间或章节边界切断内容。Overlap 可以缓解边界信息丢失，但会产生重复片段和额外索引成本。

## 结构感知切分

技术文档可按标题、段落、代码块和表格切分；PDF 可按页面和区域；合同可按条款层级。保留父章节、页码、文档 ID 和版本，有助于召回时将局部片段与完整上下文联系起来。

## Parent-Child Retrieval

可以用较小 Child Chunk 做向量检索，再返回对应的 Parent Section。这样兼顾精确召回与上下文完整，但需要保证 Parent 不会过长，也不能让无关段落被一起塞入 Prompt。

## 自测

1. Chunk 过大和过小分别可能导致什么问题？
2. Overlap 为什么既能保留边界信息，也会增加重复成本？
3. Parent-Child Retrieval 如何平衡精确召回和上下文完整性？

## 参考资料

- [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)
- [LlamaIndex: Node Parser and Chunking](https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/)
- [LangChain Text Splitters](https://python.langchain.com/docs/concepts/text_splitters/)

## 用一份操作手册比较两种切分方式

假设手册中有一条规则：“生产数据库变更需在维护窗口执行，紧急修复除外；紧急修复必须在 24 小时内补齐审批。”若按固定 300 Token 切分，可能把“紧急修复除外”与后面的审批要求拆到不同片段。检索只命中其中一段时，模型就可能遗漏重要条件。

结构切分可以按章节和条款保留父子关系：检索时用较小的条款片段提高精度，返回时同时附上父章节，供模型读取完整上下文。对于表格，应把列名、行内容和页码一起保存，不能把每个单元格独立拆成没有含义的字符串。

切分评估要使用真实查询集，比较 Recall@k、片段重复率、上下文 Token 数和最终答案正确率。Chunk 越小并不总越好，Chunk 越大也不总能增加上下文质量。
