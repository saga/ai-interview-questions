# 交叉熵损失

分类模型输出一组分数，训练数据却只告诉我们正确类别是什么。交叉熵把这两件事连接起来：它不要求模型直接输出“对或错”，而是惩罚模型给真实类别分配了多低的概率。

## 从概率而不是分数理解

模型输出的 logits 可以是任意实数，例如猫、狗、鸟分别得到 2.1、0.4、-1.2。Softmax 把它们变成概率分布。若正确答案是“猫”，模型给猫的概率越高，损失越小。

对 one-hot 标签，交叉熵可以写成：

\[
L=-\sum_i y_i\log p_i=-\log p_{\text{correct}}
\]

假设正确类别的概率是 0.8，损失约为 0.223；若只有 0.1，损失约为 2.303。第二种情况受到的惩罚明显更大，因为模型不仅猜错，而且对错误结果很有信心。

## 为什么语言模型也用它

下一个 Token 预测本质上也是分类，只不过类别数是词表大小。给定前面的 Token，模型要为词表中每个 Token 分配概率，训练目标是让真实的下一个 Token 概率变高。因此，语言模型训练常见的 next-token cross entropy，就是在每个有效位置上计算一次分类损失，再按指定规则求平均。

一个容易忽略的细节是 padding 和被忽略的位置。批次中的短句通常要补齐长度，但补齐 Token 不应被当作真实目标参与损失。实现时要使用正确的 attention mask 或 ignore index，否则模型会学会预测填充符号。

## 标签平滑与多标签任务

标签平滑把原本 100% 的目标概率稍微分给其他类别，避免模型过度自信；但它会改变目标分布，不能把它当作所有任务的默认增强。多标签分类中，一个样本可以同时属于多个类别，常用独立的 Sigmoid + Binary Cross Entropy，而不是把所有类别强制归一化成总和为 1 的分布。

## 训练中看什么

损失下降说明模型在当前目标上变得更擅长，不等于业务质量必然提高。类别严重不平衡时，准确率可能很好看，少数类召回却很差；开放式生成任务中，较低的 token loss 也不自动意味着答案有事实依据。需要结合校准、召回、人工评审或任务成功率评估。

## 自测

1. 正确类别概率从 0.8 降到 0.1，交叉熵为什么会显著变大？
2. 语言模型的 next-token loss 为什么可以看作大量分类任务的平均？
3. 多标签分类为什么通常不应直接使用单标签 Softmax 交叉熵？

## 参考资料

- [PyTorch CrossEntropyLoss](https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
- [Deep Learning：概率模型与损失函数](https://www.deeplearningbook.org/)
- [The Unreasonable Effectiveness of Deep Learning](https://www.deeplearningbook.org/)
