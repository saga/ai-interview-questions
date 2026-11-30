# KnowledgeNode 一对一教材与综合工程教程

本目录严格采用 **一个 KnowledgeNode 对应一篇独立 Markdown 主教程** 的模式。

- KnowledgeNode：**294**
- 独立 Markdown 主教程：**294**
- 绑定：`article.id === article.nodeId === article.knowledgeId === KnowledgeNode.id`
- 不按 topic 共用文章；每个知识点只有自己的主教程。
- 新增知识点必须同时新增同 ID 教程，CI 检查缺失、重复和多余文章。

## 按主题统计

- `data-architecture`：42 篇
- `data-engineering`：36 篇
- `postgresql`：20 篇
- `snowflake`：39 篇
- `snowflake-agent-ml`：44 篇
- `snowflake-data-products`：13 篇
- `snowflake-devops`：50 篇
- `snowflake-genai`：29 篇
- `snowflake-lakehouse`：21 篇

正文为 `articles/<knowledge-node-id>.md`；`index.json` 只保存文章索引、元数据和参考资料。


## 综合工程教程

另有 **8 篇综合工程教程**，位于 `integrated/`，按真实场景串联多个知识点，包括企业数据平台、ELT/CDC、治理、性能、Lakehouse、数据产品和 AI 数据应用。

- 综合教程使用 `integrated-*` 独立 ID，不注册为 KnowledgeNode。
- 关联知识点仅用于导航，不改变主教程的一对一关系。
- 综合教程不计入 294 篇节点教材阅读进度。
- `integrated/index.json` 单独维护元数据和关联 KnowledgeNode ID。
