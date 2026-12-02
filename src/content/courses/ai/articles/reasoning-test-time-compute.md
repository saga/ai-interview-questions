# 推理模型与 Test-Time Compute

传统生成通常按从左到右的顺序生成 Token。推理模型可以在给出最终答案前投入更多计算：延长一条思考轨迹、生成多个候选、搜索中间状态，或者用验证器筛选结果。这类方法常称为 Test-Time Compute Scaling，但不同方法并不是同一种算法。

## 增加计算的几种方式

最简单的是让模型在单条轨迹中生成更多中间推理。另一类方法是 Best-of-N，生成多个完整候选，再用奖励模型或验证器选择。搜索方法会维护多个未完成状态，扩展其中一部分；过程奖励模型则尝试评估中间步骤，而不仅仅看最终答案。

这些方法的适用条件不同。多采样在候选质量有差异且能够比较时更有效；搜索需要有合理的状态表示和扩展策略；验证器若不可靠，可能把错误答案筛选出来。把它们统称为“多想一会儿”会掩盖计算结构和失败模式。

## 预算应该按问题难度分配

每道题都使用最大推理预算，既浪费成本，也会增加响应时间。更合理的做法是先估计任务难度，再分配推理步数或候选数量。简单问题快速回答，复杂问题才启动更昂贵的搜索或验证。

例如，日期格式转换通常无需多轮推理；数学证明、复杂代码修改和多约束规划则可能值得增加预算。ICLR 2025 的研究也显示，Test-Time Compute 的收益会随题目难度变化，计算最优分配可以优于对所有题目使用同样的采样预算。

## 评估必须把计算成本算进去

比较推理模型时，不只报告准确率，还要报告生成 Token、调用次数、验证器成本、P95 延迟和失败率。若方法 A 准确率高一点，却要耗费十倍计算，是否值得取决于任务价值和业务限制。还要在相同预算下比较策略，避免把“用了更多计算”误写成算法本身更好。

## 自测

1. Best-of-N、过程验证和搜索分别怎样使用额外计算？
2. 为什么推理预算应随任务难度变化？
3. 对 Test-Time Scaling 的实验，除了准确率还应报告哪些指标？

## 参考资料

- [ICLR 2025：Scaling LLM Test-Time Compute Optimally](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b623663fd9b874366f3ce019fdfdd44-Abstract-Conference.html)
- [Test-Time Scaling in Reasoning LLMs: Inference Regimes and Reproducibility](https://arxiv.org/abs/2608.04001)
- [OpenAI：Reasoning models](https://platform.openai.com/docs/guides/reasoning)
