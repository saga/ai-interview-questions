# Prompt、程序与改进器自动优化

Prompt 优化可以从手工写规则转向自动搜索。系统生成多个候选 Prompt，在评测集上比较，再根据历史结果提出新版本。更进一步，优化器自身也可以被优化：不仅改变 Prompt，还改变产生候选的策略。

## 不同路线在优化什么

OPRO 根据历史候选及其分数，让语言模型提出新候选；Promptbreeder 进一步演化生成变异 Prompt 的元提示；TextGrad 使用文本反馈指导复合系统中可优化变量的更新；DSPy 面向声明式 LM 程序，根据指标优化提示和示例；STOP 研究把改进程序本身作为下一轮改进对象。

它们的搜索空间、反馈形式和自动化程度不同，不应被笼统说成同一种“自动 Prompt 优化”。

## 评测协议决定搜索方向

若优化器只看到一个评测集，它可能学会迎合该数据集的措辞或答案格式。要设置训练/搜索集、验证集和独立留出集，固定评估流程，记录每个候选的 Prompt、模型版本、分数和 Token 预算。

## 防止搜索过拟合

除了平均分，还要看子任务表现、稳定性和失败类型。候选应保留版本，发布前运行回归集；性能退化时回滚。优化器不能通过修改评测脚本或扩大工具权限提高自己的分数。

## 自测

1. OPRO、Promptbreeder、TextGrad 和 DSPy 分别主要优化什么对象？
2. 为什么 Prompt 搜索需要独立留出集？
3. STOP 中“优化改进器”与普通 Prompt 优化有什么区别？

## 参考资料

- [Large Language Models as Optimizers (OPRO)](https://arxiv.org/abs/2309.03409)
- [Promptbreeder](https://arxiv.org/abs/2309.16797)
- [TextGrad](https://arxiv.org/abs/2406.07496)
- [DSPy](https://arxiv.org/abs/2310.03714)
