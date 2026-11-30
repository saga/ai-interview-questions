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
## 先判断团队需要的是函数、作业还是服务

如果需求是对表中每行计算一个派生值，UDF 通常更直接；若是多步批处理和状态管理，Procedure 可能足够；若需要长时间运行的 API、复杂系统依赖、模型服务或多个容器协作，才值得评估 Snowpark Container Services。不要因为团队熟悉 Docker，就把所有数据转换都迁移成容器服务。

Container Services 的核心对象各有职责：镜像定义应用和依赖，Compute Pool 提供运行容器的计算资源，Service Specification 描述服务实例、资源和网络等配置，Service 对象管理部署后的服务。镜像仓库、服务授权和网络配置也属于上线链路的一部分。

## 生产发布要考虑软件供应链

镜像应从受控基础镜像构建，固定依赖版本，并记录镜像 Digest、源码 Commit 和构建流水线。仅使用可变 Tag，会让同一部署定义在不同时间拉取到不同内容，降低回滚和审计能力。上线前扫描操作系统包和 Python/Node 等应用依赖；高危漏洞应有修复或风险豁免记录。

容器内不应放置长期静态凭证。服务访问 Snowflake 对象或外部 API 时，应使用受控身份、Secret 和明确授权；网络访问范围应按依赖逐项配置。容器化并不会自动绕过 Snowflake 的 RBAC，也不应成为扩大数据访问权限的理由。

## 可用性不是“Service 状态为 RUNNING”

至少要监控实例重启、健康检查、请求延迟、错误率、Compute Pool 容量、资源耗尽和日志输出。服务可能处于运行状态，但依赖的数据库、模型或外部 API 已经不可用。健康检查应反映服务是否能够完成关键依赖检查，而不只是进程是否存在。

升级时先部署候选镜像，验证 API 契约和数据结果，再切换流量；保留上一个已知良好镜像和服务配置。回滚后还要检查数据库 Schema 是否兼容，避免应用版本退回后无法读取已经变更的数据结构。
