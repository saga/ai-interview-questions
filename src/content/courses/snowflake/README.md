# KnowledgeNode 一对多教材与综合工程教程

本目录采用 **一个 KnowledgeNode 对应一篇或多篇独立 Markdown 教材** 的模式。

- KnowledgeNode：**294**
- 当前独立 Markdown 教材：**294**
- 每篇文章通过 `nodeId` / `knowledgeId` 关联一个 KnowledgeNode；文章 `id` 独立且全局唯一。
- 一个 KnowledgeNode 至少有一篇文章，可以继续关联多篇深度专题或案例；文章文件路径全局唯一。
- 文章数量不要求与 KnowledgeNode 数量相等；为已有知识点增加文章不需要新增 KnowledgeNode。
- 新增知识点至少提供一篇教材，CI 检查知识点覆盖、文章 ID 和文件路径完整性。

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

正文为 `articles/<article-id>.md`；`index.json` 保存文章索引、所属 KnowledgeNode、元数据和参考资料。


## 综合工程教程

另有 **8 篇综合工程教程**，位于 `integrated/`，按真实场景串联多个知识点，包括企业数据平台、ELT/CDC、治理、性能、Lakehouse、数据产品和 AI 数据应用。

- 综合教程使用 `integrated-*` 独立 ID，不注册为 KnowledgeNode。
- 关联知识点仅用于导航，不改变主教程的一对一关系。
- 综合教程不计入 294 篇节点教材阅读进度。
- `integrated/index.json` 单独维护元数据和关联 KnowledgeNode ID。
