# Agent 工具安全

Agent 工具把模型输出连接到真实系统。风险不只是模型说错话，而是它可能读取越权数据、执行未授权写操作，或借助工具访问不应触达的文件和网络。工具安全要从权限边界、输入校验和执行隔离三个方面设计。

## 最小权限和显式授权

每个工具只开放完成任务所需的动作。只读查询与写操作分开；每次调用都由服务端根据可信身份验证资源范围。不能信任模型自己传入的 user_id、tenant_id 或“用户已同意”的文字。

## 输入校验和副作用控制

参数要进行 Schema 校验、范围检查和业务规则验证。写操作应有幂等键、事务和状态转换检查。模型生成的 SQL、Shell、URL 和文件路径不能直接执行，必须通过参数化、允许列表和规范化处理。

## 沙箱边界

执行代码时限制文件系统、网络、进程、资源和凭证访问。容器不自动等于安全沙箱，仍需检查容器能力、挂载目录、内核共享和出站网络。工具返回的数据也要作为不可信输入，防止间接提示注入。

## 自测

1. 为什么工具调用参数中的用户身份不能直接被信任？
2. 哪些措施可以避免重复执行写操作？
3. 沙箱除了文件系统还需要限制哪些资源？

## 参考资料

- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [OWASP LLM Application Security Verification Standard](https://owasp.org/www-project-llm-verification-standard/)
- [NIST SP 800-190: Application Container Security](https://csrc.nist.gov/pubs/sp/800/190/final)
