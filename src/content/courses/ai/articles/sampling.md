# 解码采样策略

语言模型每一步都会输出词表上的概率分布，但下一步到底选哪个 Token？贪心解码总是选概率最大的 Token；采样则根据概率随机抽取，temperature、top-k 和 top-p 用来控制候选分布。

## Temperature 改变分布的尖锐程度

把 logits 除以温度 T 再做 Softmax。T 小于 1 会放大高低分差距，让高概率 Token 更容易被选中；T 大于 1 会让分布更平，生成更有变化。temperature 不会重新训练模型，也不会增加模型知识。

## Top-k 和 Top-p

Top-k 只保留概率最高的 k 个 Token，再在其中重新归一化。Top-p（nucleus sampling）则按概率从高到低累加，保留累计概率达到 p 的最小集合。top-p 的候选数量随分布变化：模型很确定时可能只保留少数 Token，不确定时集合会更大。

## 任务不同，解码策略也不同

创意写作希望有多样性，适当提高温度可能有帮助。分类、抽取和工具参数生成更重视稳定与格式正确，通常使用较低温度，并结合受约束解码和服务端 Schema 校验。

即使温度为零，也不代表结果在所有硬件和版本中绝对可复现。浮点计算、并行执行、模型升级和采样实现都会影响边界情况。

## 自测

1. temperature 大于 1 时，Softmax 分布通常会怎样变化？
2. Top-k 与 top-p 的候选集合是如何确定的？
3. 为什么结构化抽取任务通常不需要高温采样？

## 参考资料

- [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751)
- [Hugging Face: Generation Strategies](https://huggingface.co/docs/transformers/generation_strategies)
- [The Neuroscience of Language Models?](https://arxiv.org/abs/2309.06570)
