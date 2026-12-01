# Cortex Search 检索权限与文档级授权

企业知识库同时包含公开政策、客户投诉和内部调查材料。Cortex Search 找到一段高度相关的内部调查记录，但当前用户没有权限查看。检索相关性不能代替访问控制；只要未经授权的片段进入模型上下文，就可能通过摘要或引用泄露。

## 权限元数据必须进入数据模型

索引源数据应包含稳定的 access_domain、tenant、jurisdiction、classification 和 publication_status 等字段。文档更新时，这些元数据也必须同步维护。若权限字段缺失或格式不一致，检索过滤就可能出现遗漏。

请求时的过滤条件必须来自可信身份上下文，而不是由用户在 Prompt 中自由指定。用户可以提出“只看日本地区”，但不能自行声明自己属于哪个租户或有权访问哪个客户。

## Owner 权限不等于调用者权限

Cortex Search 服务的执行权限模型需要按配置确认。使用服务 Owner 权限时，不能假设调用者自动拥有底层表权限，也不能把 Owner 权限变成绕过业务 Entitlement 的捷径。要明确服务可返回的范围、过滤器来源和调用身份。

## 过滤应在检索阶段执行

对高敏文档，访问过滤应尽可能在检索结果进入模型上下文前完成。仅在生成答案后检查是否能显示引用，可能已经太晚，因为模型可能已使用未授权片段生成摘要。

过滤字段应使用受控值，并在服务端校验。不要允许用户通过传入任意 tenant_id、customer_id 或 access_domain 扩大检索范围。

## 负向测试矩阵

构建不同 Role、用户和地区的测试矩阵；尝试通过同义词、拼写变化和过滤参数访问未授权文档；检查响应、引用和日志中是否泄露敏感片段。对多轮会话，还要验证身份变化或会话过期后不会沿用旧授权上下文。

## 案例：用户篡改租户过滤条件

应用把 tenant_id 作为普通参数传给 Search 服务。用户修改参数后，检索到了另一个租户的合同片段。修复方式是从可信身份上下文生成过滤条件，并在服务端验证租户归属，而不是增加一条 Prompt 指令要求模型不要跨租户访问。

## 自测

1. 权限字段是否来自权威身份和数据源？
2. 过滤是否在检索阶段执行？
3. 是否验证 Owner 权限服务的实际数据范围？
4. 是否测试了多轮会话、同义词和参数篡改？

## 参考资料

- [Cortex Search Overview](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview)
- [Cortex Search Access Control](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-access-control)
