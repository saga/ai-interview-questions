# 实时多模态交互系统

实时语音 Agent 与普通聊天系统的区别，不只是输入从文字变成音频，而是交互状态始终在变化：用户可能停顿、打断、继续说话，模型可能已经开始回复，后台工具结果又可能在此时到达。系统必须管理时间和状态，而不只是拼接一段完整转录文本。

## 传统级联管道的优缺点

常见架构是 VAD → ASR → LLM → TTS。它模块清晰，便于替换和调试，但每个模块等待上一个阶段结束，容易形成半双工交互。VAD 若把短暂停顿当作语句结束，可能过早触发模型；ASR 延迟也会推迟响应。

## 微轮次让对话更接近全双工

Full-duplex 系统持续接收用户音频，同时允许 Agent 输出。它可以把长轮次拆成短时间片（micro-turn），在小窗口内更新识别、理解和响应状态。用户插话时，系统需要决定是否停止当前 TTS、撤销未发送内容，或把新语音并入当前任务。

Semantic Endpoint Detection 不只看静音，还会判断用户是否真的说完。暂停可能是犹豫，而不是轮次结束；因此纯声学 VAD 与语义端点检测解决的是不同问题。

## 前台与后台模型协作

前台模型负责低延迟的听说交互；后台模型可以进行较慢的推理、检索或工具操作。两者共享任务状态，但需要版本化的上下文和时间戳，避免后台结果返回时，前台对话状态已经改变。

## 评估实时交互

要评估端到端延迟、打断检测准确率、端点检测、回声与噪声处理、响应质量和工具调用时序。网络、设备缓冲、音频编码和上下文增长都可能成为瓶颈。

## 自测

1. 传统 VAD/ASR/LLM/TTS 管道为什么容易产生半双工延迟？
2. 微轮次与语义端点检测分别解决什么问题？
3. 后台推理结果返回时，如何避免覆盖已经变化的前台会话状态？

## 参考资料

- [DuplexCascade: Full-Duplex Speech-to-Speech Dialogue with Micro-Turn Optimization](https://arxiv.org/abs/2603.09180)
- [FireRedChat: A Full-Duplex Voice Interaction System](https://arxiv.org/abs/2509.06502)
- [FD-VAD: Semantic Endpoint Detection for Streaming Full-Duplex Speech](https://arxiv.org/abs/2609.35791)
