# Cortex Search 检索权限与文档级授权

## 搜索结果相关，为什么仍然不能返回给当前用户

企业知识库同时包含公开政策、客户投诉和内部调查材料。Cortex Search 找到一段高度相关的内部调查记录，但当前用户没有权限查看。检索相关性不能代替访问控制。

## 将权限元数据带入索引

索引源数据应包含稳定的 access_domain、tenant、jurisdiction、classification 和 publication_status 等字段。请求时的过滤条件必须来自可信身份上下文，而不是由用户在 Prompt 中自由指定。

## Owner's Rights 与访问控制

Cortex Search 的服务执行权限模型需要按配置确认。使用服务 Owner 权限时，不能假设调用者自动拥有底层表权限，也不能把 Owner 权限变成绕过业务 Entitlement 的捷径。要明确服务可返回的范围、过滤器来源和调用身份。

## 负向测试

构建不同 Role/用户/地区的测试矩阵；尝试通过同义词、拼写变化和过滤参数访问未授权文档；检查响应、引用和日志中是否泄露敏感片段。对高敏文档，验证检索前过滤而不只是回答后过滤。

## 自测

1. 为什么检索相关性不代表用户有权读取结果？
2. access_domain 由用户输入而不是身份系统提供，会产生什么风险？
3. 如何测试模型无法通过改写问题绕过文档级授权？

## 参考资料

- [Cortex Search Overview](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-overview)
- [Cortex Search Access Control](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-access-control)

## 避免过滤器成为用户可控的越权入口

服务端应从已认证用户的 Session/Entitlement 中生成访问过滤条件，并对过滤字段做白名单校验。用户可以提出“只看日本客户”，但不能通过参数传入其他租户 ID 来扩大权限。对多轮会话还要重新验证身份上下文，不能把上一轮已授权的过滤条件当作永久授权。
