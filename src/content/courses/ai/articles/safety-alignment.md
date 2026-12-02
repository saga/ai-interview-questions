# 安全对齐落地

安全对齐不是模型训练结束后加一个分类器就完成了。生产系统需要把安全要求工程化为输入过滤、输出审查、权限控制、执行沙箱和红队回归集，并持续验证这些控制是否有效。

## 多层防御

输入层可以检测敏感信息和明显恶意请求；模型层通过训练和提示规范减少不安全输出；工具层实施最小权限、参数校验和资源隔离；输出层审查高风险内容或操作结果。任意单层失效时，其他层仍能限制损害。

## 模型自律不是授权系统

模型可能误判用户身份、工具权限或外部文档中的指令。是否允许读取客户数据、修改资源或执行命令，应由服务端基于可信身份和策略决定。

## 红队用例进入 CI

安全测试应覆盖提示注入、越权工具调用、数据泄露、危险代码和跨租户访问。把失败样本变成固定回归用例，在 Prompt、模型、工具或权限策略变更时重新执行。

## 事故响应

要能快速撤销凭证、禁用工具、隔离模型版本、回滚配置并查询审计轨迹。没有停止和回滚能力的 Agent 系统，很难在安全事件中控制影响范围。

## 自测

1. 为什么安全对齐需要多层防御？
2. 模型自律与工具授权系统分别负责什么？
3. 为什么红队用例应纳入持续集成回归？

## 参考资料

- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
