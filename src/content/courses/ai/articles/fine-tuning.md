# 全量微调与 PEFT 选型

模型适配业务时，可以更新全部参数，也可以只训练一小部分参数。全量微调自由度最大，但训练和版本管理成本高；PEFT（Parameter-Efficient Fine-Tuning）用 LoRA、Adapter、Prefix Tuning 等方式减少可训练参数。

## 全量微调适合什么情况

若任务与原模型差异很大、需要大幅改变表示能力，或有足够数据和算力，全量微调可能值得考虑。但要保存优化器状态、梯度和权重，训练显存远大于模型权重本身。还要评估灾难性遗忘：模型可能提升目标领域能力，却损失通用能力。

## PEFT 的几种方式

LoRA 学习低秩权重增量；Adapter 在网络层之间增加小模块；Prefix/Prompt Tuning 学习少量虚拟 Token 或前缀表示。它们把适配能力限制在较小参数空间，便于共享基础模型和管理多个任务版本。

## 先判断问题是否需要微调

若问题来自知识更新或私有文档，RAG 往往更合适；若问题是输出格式、任务风格、固定领域行为或工具调用模式，SFT/LoRA 可能更有效。微调不是给模型“灌入所有新文档”的通用方案。

## 选型验证

固定基座模型、数据、训练预算和独立评测集，比较全量微调与 PEFT 的质量、遗忘、延迟、显存和版本维护成本。部署时还要确认 Adapter 与基础模型、Tokenizer 和推理引擎兼容。

## 自测

1. 全量微调为什么需要比仅存模型权重更多的显存？
2. RAG 与 LoRA 分别适合解决哪类变化？
3. 为什么需要测试微调后是否遗忘通用能力？

## 参考资料

- [Parameter-Efficient Transfer Learning for NLP (Adapter)](https://arxiv.org/abs/1902.00751)
- [LoRA](https://arxiv.org/abs/2106.09685)
- [QLoRA](https://arxiv.org/abs/2305.14314)
- [Hugging Face PEFT](https://huggingface.co/docs/peft/)
