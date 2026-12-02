# 检索排序：Learning to Rank 与重排

检索系统通常先尽可能找出一批候选，再把最相关的结果排在前面。召回回答“哪些文档可能相关”，排序回答“哪些文档应该排在最前”。两者优化目标不同，不能只看搜索结果数量。

## 三个阶段

第一阶段通常使用倒排或 ANN 索引快速召回几百到几千个候选。第二阶段用更强的模型对候选重新打分。第三阶段还可能加入业务规则、权限过滤、新鲜度或多样性约束。

## Learning to Rank

Learning to Rank 使用人工标注、点击行为或相关性等级训练排序模型。Pointwise 把每个查询—文档对当作单样本预测相关性；Pairwise 学习相关文档应排在不相关文档前面；Listwise 直接优化列表级排序目标。

点击不等于相关。用户可能因为位置靠前而点击，也可能因为标题吸引而打开后迅速离开。使用点击日志训练时，需要考虑位置偏差和曝光偏差。

## 评价排序质量

NDCG@k 适合处理分级相关性，MRR 关注第一个相关结果的位置，Recall@k 则衡量相关内容是否进入候选集合。指标要对应业务：客服知识检索可能更关心第一个答案是否正确，研究搜索可能更关心相关文献覆盖率。

## 自测

1. 为什么召回和排序要分成不同阶段？
2. Pointwise、Pairwise 和 Listwise 训练方式有何区别？
3. 点击日志中的位置偏差会怎样影响排序模型？

## 参考资料

- [Learning to Rank for Information Retrieval](https://www.nowpublishers.com/article/Details/INR-016)
- [RankNet](https://www.microsoft.com/en-us/research/publication/learning-to-rank-using-gradient-descent/)
- [XGBoost Learning to Rank](https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html)

## 排序结果要结合用户真正要找的内容

搜索“如何延长数据库备份保留期”，候选文档可能包括备份策略、恢复操作、存储成本和合规政策。它们都与备份有关，但只有其中一篇可能直接说明保留期配置。只根据关键词数量排序，容易把篇幅较长、重复术语较多的文档放在前面。

相关性标注应区分“直接解决问题”“提供必要背景”和“主题相近但不能回答”。点击日志也不能直接当作正确性标签：排在第一位的结果更容易被点击，排序模型可能只是学会了位置偏差。
