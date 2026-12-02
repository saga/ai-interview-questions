# Patch Embedding：图像为什么会变成一串 Token

Transformer 接收的是序列，而图像是二维像素网格。ViT 的做法是把图像切成固定大小的 Patch，把每个 Patch 展平成向量，再投影到模型隐藏维度。这一步决定了视觉 Transformer 的序列长度，也直接影响注意力计算量。

## 从图像到 Token

假设输入图像为 224×224，Patch 大小为 16×16，不重叠切分时，每个方向有 14 个 Patch，总计 196 个视觉 Token。每个 Patch 包含 16×16×3 个 RGB 数值，再经线性投影变成 d 维向量。

\[
N=(H/P)(W/P)
\]

若把 Patch 边长从 16 降到 8，Token 数会从 196 增加到 784，也就是 4 倍。标准全局自注意力需要计算 Token 两两关系，主要的序列相关项大约随 \(N^2\) 增长，因此这一步会使注意力矩阵规模增加 16 倍。

## 更细的 Patch 不一定更好

小 Patch 保留更多空间细节，对小目标、文字和精细边界可能有帮助；代价是计算、显存和训练成本都更高。大 Patch 降低序列长度，但可能把细小结构平均掉。具体效果还取决于模型规模、预训练数据、输入分辨率和任务类型。

## 多分辨率部署

同一个 ViT 用 224 和 448 分辨率时，若 Patch 大小不变，Token 数会变成 4 倍，注意力的平方项大约增至 16 倍。高分辨率推理不是免费提升精度，必须评估延迟和显存预算。

## 自测

1. Patch 数量由图像尺寸和 Patch 大小如何决定？
2. Patch 边长减半时，为什么全局注意力成本可能增长 16 倍？
3. 哪些任务可能从更小 Patch 中获益，代价是什么？

## 参考资料

- [An Image is Worth 16x16 Words](https://arxiv.org/abs/2010.11929)
- [How to Train Your ViT? Data, Augmentation, and Regularization](https://arxiv.org/abs/2106.10270)
