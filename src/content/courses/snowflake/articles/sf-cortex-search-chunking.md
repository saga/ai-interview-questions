# Cortex Search 文档切分与检索质量

## 文档已入库，为什么搜索仍然找不到关键条款

企业把数百页产品政策放入 Cortex Search。用户搜索“提前赎回限制”，却只返回文档开头的概述，没有召回真正的限制条款。常见原因包括 Chunk 过大、标题与正文分离、元数据缺失或检索列选择不当。

## Chunk 不是越大越好

切分要平衡上下文完整性和检索精度。太小会丢失定义和条件；太大则把多个主题混在一起，向量表示不容易聚焦。表格、条款编号、标题和脚注需要特殊处理，避免切分后失去关系。

## 保留元数据

至少考虑 document_id、section、effective_date、publication_status、business_domain、jurisdiction 和 access_domain。检索结果要带来源位置和版本，便于引用和权限过滤。过期文档应从有效索引中撤出或显式标记。

## 评测

建立真实查询集，记录期望文档和关键段落；测量 Recall@K、Precision@K 和引用准确性。检索结果“看起来相关”不等于包含正确条款。对金融政策应测试版本、地区和客户类型过滤。

## 自测

1. Chunk 太大与太小分别会造成什么检索问题？
2. 为什么政策文档必须保留生效日期和司法辖区元数据？
3. 如何证明检索命中了关键条款，而不只是主题相近？

## 参考资料

- [Cortex Search Overview](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview)
- [Cortex Search Best Practices](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-best-practices)

## 文档切分的实际例子

一份产品说明书中，标题“提前赎回”下面包含资格、通知期限、费用和例外条款。若把标题与正文拆开，检索片段可能只返回“需提前通知”，却丢失通知天数和适用客户类型。切分时应尽量保留标题路径、条款编号和表格行列关系，并用真实问题检查返回片段是否包含完整条件。
