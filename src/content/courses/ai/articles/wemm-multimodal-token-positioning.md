# 多模态序列中的 Embedding Token 编排

多模态模型有时需要从同一条视频和文本序列中提取两种表示：一种只代表视频片段，另一种代表视频与字幕的联合内容。可以在合适的位置插入特殊 embedding token，利用因果注意力的可见范围，在一次前向计算中读取多个粒度的表征。

## 因果掩码提供了什么

假设序列按以下顺序排列：视频片段 Token、一个 embedding token、对应的 ASR 文本 Token、最后一个 embedding token。因果 LLM 的每个位置只能看到自己和之前的 Token。

第一个 embedding 位置只能看到视频内容，因此可作为视频片段表示；最后一个 embedding 位置可以看到视频和字幕，形成联合表示。训练时可以在两个位置施加不同监督目标。

## 顺序不能随便换

若把 ASR 文本放在视频之前，第一个 embedding 位置看到的内容就会改变；若使用双向注意力，上述因果可见性假设也不成立。Token 编排实际上定义了哪些信息可以进入哪个表示。

特殊 Token 还必须被 Tokenizer 和模型正确注册，训练目标要明确区分不同粒度。只在推理时插入字符串，不会自动产生有意义的向量。

## 自测

1. 为什么第一个 embedding token 可以只读取视频片段？
2. 为什么最后一个 embedding token 可以得到视频与字幕的联合表示？
3. 若把文本放在视频段之前，会改变什么？

## 参考资料

- [ImageBind](https://arxiv.org/abs/2305.05665)
- [VideoMAE](https://arxiv.org/abs/2203.12602)
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
