# 计算机视觉（CNN）

在图像中，相邻像素通常比远处像素更有直接关系；同一种边缘或纹理也可能出现在画面的不同位置。卷积神经网络把这两种规律写进了网络结构：局部感受野和权值共享。

## 卷积核在做什么

一个卷积核在图像上滑动，对每个局部窗口做加权求和。若某组权重对水平边缘响应强，那么它会在不同位置识别相似的水平边缘。参数不随图像宽高线性增加，这就是权值共享的好处。

多层卷积逐步组合特征：前层更容易识别边缘和纹理，中间层组合出局部形状，深层可以表示对象部件。池化或步幅卷积减少空间分辨率，让后续计算更便宜，但也会丢掉细节。

## 为什么 CNN 对数据更节省

卷积把“局部结构有意义、相同模式可平移复用”的先验直接写进模型。小数据集训练时，这些先验通常能提高样本效率。代价是全局关系需要通过多层堆叠和扩大感受野逐步建立，模型不像全局注意力那样能在一层中直接连接远距离位置。

例如，检测道路上的交通标志，局部边缘和形状非常重要；判断一张图中的两个物体是否相互作用，则可能需要更强的全局关系建模。

## 与 ViT 的关系

Vision Transformer 把图像切成 Patch Token，用自注意力建模全局关系。它没有传统卷积那样强的局部归纳偏置，因此对数据规模和预训练更敏感。今天的视觉系统并不是 CNN 被 ViT 完全取代：检测、分割、移动端和混合架构仍会根据延迟、内存和数据条件选择不同方案。

## 自测

1. 权值共享为什么能降低 CNN 的参数规模？
2. 卷积网络中的局部感受野提供了什么归纳偏置？
3. 为什么全局注意力并不意味着 ViT 在所有数据规模下都优于 CNN？

## 参考资料

- [Deep Learning：Convolutional Networks](https://www.deeplearningbook.org/contents/convnets.html)
- [ImageNet Classification with Deep Convolutional Neural Networks](https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)
- [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929)
