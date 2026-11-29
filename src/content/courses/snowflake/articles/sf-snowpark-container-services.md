# Snowpark Container Services 的应用边界

## 为什么普通 UDF 不适合所有数据应用

团队希望运行需要自定义系统库、长时间服务进程和复杂依赖的 Python 应用。UDF 和 Procedure 适合受控函数/过程执行，但不是任意容器服务的替代品。Snowpark Container Services 提供容器化运行能力，适合更完整的服务和应用工作负载。

## 运行模型

容器镜像、Compute Pool、Service Specification、网络和服务权限共同决定应用如何运行。镜像构建、漏洞扫描、依赖来源和资源配置都需要纳入交付流程。不要把容器运行等同于拥有无限制主机权限。

## 选择边界

简单 SQL/Python 变换优先考虑 SQL、UDF 或 Procedure；需要常驻服务、复杂运行时或多容器协作时，再评估 Container Services。还要考虑冷启动、资源成本、网络访问和运维责任。

## 验收

验证镜像可复现、服务健康检查、身份授权、资源配额、网络路径、日志和升级回滚。部署成功不代表服务具备生产级可用性。

## 自测

1. 哪些需求说明 UDF/Procedure 可能不够？
2. Compute Pool 和 Container Service 分别承担什么角色？
3. 容器镜像更新前需要验证哪些供应链和运行指标？

## 参考资料

- [Snowpark Container Services Overview](https://docs.snowflake.com/en/developer-guide/snowpark-container-services/overview)
- [Compute Pools](https://docs.snowflake.com/en/developer-guide/snowpark-container-services/working-with-compute-pool)

## 容器服务的生产运维要求

除镜像能启动外，还要设置健康检查、资源请求与上限、日志输出、服务间认证、网络访问范围和滚动升级策略。镜像应使用固定 Tag 或 Digest，避免同名 Tag 被覆盖后无法复现。上线前扫描依赖漏洞，发布后监控 Compute Pool 利用率、重启次数和请求延迟。
