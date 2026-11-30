# 企业数据域与数据责任边界

## 客户数据跨 CRM、核心银行与风险域时，谁负责业务定义？

为什么同一份客户数据会在 CRM、核心银行和风险系统中出现不同的业务 Owner？

## 学习目标
理解数据域与数据库对象的区别，并能为业务定义、质量、产品发布和平台运行分配责任。

## 业务场景
金融机构把客户、账户、交易、持仓和风险数据集中到 Snowflake。客户记录冲突时，CRM 团队认为客户主数据由业务维护，风险团队认为风险口径属于自己，平台团队却成了所有问题的默认接单方。这不是数据库权限问题，而是数据责任没有按业务域划清。

## 数据域不等于 Database 或 Schema
数据域围绕稳定业务能力组织责任，例如客户、账户、交易、证券和风险。它回答“谁对数据含义和质量负责”；Database/Schema 回答“对象放在哪里、如何组织和授权”。一个域可以有多个 Schema，也可以从多个源系统整合数据。物理结构变化不应自动改变业务 Owner。

建议明确四类责任：业务 Owner 批准业务定义、用途和质量容忍度；Data Steward 维护术语、分类和质量规则；Data Product Owner 维护接口、版本、SLO 和消费者沟通；Platform Owner 提供运行环境、授权机制、可观测性和恢复能力。一个人可以兼任，但责任不能消失。

## 在 Snowflake 中表达技术边界
可按业务域划分 Database 或 Schema，并用 Role 表达操作职责：

~~~sql
CREATE DATABASE WEALTH_DATA;
CREATE SCHEMA WEALTH_DATA.CUSTOMER;
CREATE ROLE WEALTH_CUSTOMER_READER;
GRANT USAGE ON DATABASE WEALTH_DATA TO ROLE WEALTH_CUSTOMER_READER;
GRANT USAGE ON SCHEMA WEALTH_DATA.CUSTOMER TO ROLE WEALTH_CUSTOMER_READER;
GRANT SELECT ON ALL TABLES IN SCHEMA WEALTH_DATA.CUSTOMER
  TO ROLE WEALTH_CUSTOMER_READER;
GRANT SELECT ON FUTURE TABLES IN SCHEMA WEALTH_DATA.CUSTOMER
  TO ROLE WEALTH_CUSTOMER_READER;
~~~

这只表达技术访问。还应在目录或 Git 仓库记录业务 Owner、源系统 Owner、质量责任人、发布审批人和消费者。不要把 OWNERSHIP 广泛授给所有域成员；对象所有权、日常写入、读取和策略管理应分离。

## 客户主数据案例
CRM 提供客户基本信息，核心银行系统提供账户关系，财富管理平台提供客户经理归属。客户域负责定义“当前有效客户”的规则，但不一定拥有三个源系统。发生客户合并时，客户域决定主标识、合并规则和历史追踪；平台团队负责管道可重跑；风险域消费标准化结果，不应私自改变客户主键。

发生错误时，团队应能回答：谁确认业务事实、谁修复源系统、谁修复整合逻辑、谁评估下游影响、谁批准重新发布。如果每次都要临时协调，责任边界还没有落地。

## 常见误区与验收
把数据域等同于 Schema，会让物理结构决定业务责任；把平台团队当作所有数据的 Owner，会让业务定义无人负责。验收时检查每个核心数据集是否有业务和技术 Owner、指标是否有定义和审批记录、质量告警是否能路由到责任团队，以及数据产品是否有版本和弃用规则。

## 自测
1. 客户域整合 CRM 与核心银行数据，谁应批准“客户有效状态”的定义？为什么不应由 DBA 单方面决定？
2. 一个表位于 CUSTOMER Schema，是否足以证明财富管理团队拥有它？
3. 平台团队可以管理 Role 和 Schema，是否意味着它也拥有客户主数据的业务口径？

## 参考资料
- [Snowflake Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
- [Database, Schema, and Object Overview](https://docs.snowflake.com/en/user-guide/intro-summary)