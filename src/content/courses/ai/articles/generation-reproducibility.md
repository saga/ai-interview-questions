# 生成可复现性

对同一个问题连续调用模型两次，答案可能略有不同。原因不仅是 temperature：模型版本、Tokenizer、采样实现、并行执行、浮点精度和服务端默认参数都可能改变结果。工程上要区分“尽量复现”和“保证逐字节一致”。

## 固定配置能做什么

记录模型权重 revision、Tokenizer、Chat Template、system prompt、采样参数、随机种子、推理引擎版本和硬件配置，可以显著提高复现能力。对离线评估，还要保存输入数据集版本和评估代码。

随机种子只控制部分随机过程；它不能解决模型权重或运行环境变化，也不一定能让不同 GPU kernel 的浮点结果逐位一致。

## 可复现不是正确性

同一个错误答案每次都生成，也只是稳定地犯错。生产系统需要同时关注可复现性、质量、事实性和安全性。对工具调用、交易、数据更新等操作，应该验证结构、权限和幂等性，而不是依赖模型输出稳定。

## 一个实用做法

为关键回归样本保存完整请求、响应、模型版本和 trace。升级模型或推理引擎时，跑固定数据集，比较任务成功率、格式正确率、拒答行为和延迟分布。对允许非确定性的任务，比较统计指标而不是要求文本完全相同。

## 自测

1. 为什么固定随机种子仍不能保证所有环境中逐字节一致？
2. 可复现性与正确性是同一件事吗？
3. 模型升级回归测试应保存哪些版本信息？

## 参考资料

- [PyTorch Reproducibility](https://pytorch.org/docs/stable/notes/randomness.html)
- [Hugging Face Generation Configuration](https://huggingface.co/docs/transformers/main_classes/text_generation)
