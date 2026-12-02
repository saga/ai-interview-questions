# SFT 监督微调

预训练模型会续写文本，但不一定理解用户是在提问、要求总结，还是希望调用工具。监督微调（Supervised Fine-Tuning, SFT）通过示例让模型学习“遇到某类输入时，应该怎样完成任务”。

## 从预训练文本到指令样本

预训练数据可以是一段普通网页文本；SFT 数据则常采用多轮对话或指令—回答格式。模型读取用户消息和系统上下文，预测助手回复。训练时通常只对需要模型生成的 Token 计算损失，用户输入和固定模板部分可能被 mask。

数据格式很重要。若多轮对话的角色标记、结束 Token 或工具调用格式不一致，模型学到的可能是错误的对话结构，而不是任务本身。

## SFT 教会什么，也教不会什么

好的 SFT 能改善指令跟随、格式输出、工具使用和领域任务表现。但模型容易模仿训练答案的表面模式；若样本缺少反例或边界情况，遇到稍有变化的输入可能失败。

SFT 也不会自动让模型事实正确。若参考答案中存在错误，模型会被训练去复现这些错误。

## 数据和评测

样本要覆盖正常问题、歧义输入、拒答边界、多轮上下文和工具异常。训练集与评测集应去重，并检查模板、用户或文档是否跨集合泄漏。上线前还要测试模型是否过度迎合、过度拒答或出现格式漂移。

## 自测

1. SFT 和预训练在数据形式上有什么区别？
2. 多轮对话训练为什么需要正确设置角色标记和 Loss Mask？
3. 为什么 SFT 提升指令跟随能力不代表模型事实准确性必然提高？

## 参考资料

- [Training Language Models to Follow Instructions with Human Feedback](https://arxiv.org/abs/2203.02155)
- [Flan: Finetuned Language Models Are Zero-Shot Learners](https://arxiv.org/abs/2109.01652)
- [Hugging Face TRL: SFTTrainer](https://huggingface.co/docs/trl/sft_trainer)
