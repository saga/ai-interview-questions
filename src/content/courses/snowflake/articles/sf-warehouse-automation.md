# Warehouse 自动暂停、恢复与运行窗口

## Warehouse 自动暂停了，为什么应用首次查询变慢

自动暂停可以减少空闲计算消耗，但暂停后的首次查询需要恢复 Warehouse，可能产生启动延迟。对低频分析这通常可以接受；对交易运营看板或实时风控，则可能影响用户体验。

## 自动暂停与自动恢复

AUTO_SUSPEND 控制空闲一段时间后暂停，AUTO_RESUME 控制有查询到来时是否自动恢复。设置时要考虑查询间隔、启动延迟、缓存影响和业务 SLO。过短的暂停窗口可能频繁暂停/恢复，过长则产生空闲成本。

## 不同工作负载不同策略

批处理可按运行窗口启动并在结束后暂停；BI 可在工作时段保持运行或使用较短空闲窗口；开发环境可采用更积极的暂停；关键服务则需要评估首次响应时间。不要全账户统一一个 AUTO_SUSPEND 值。

## 监控与验收

观察 Warehouse 使用时段、空闲时间、自动恢复次数、查询延迟和 credits。若频繁启动且查询很短，可能需要调整窗口或连接池行为；若长时间空闲，检查应用是否持续保持 Warehouse 活跃。

## 自测

1. 为什么自动暂停会影响首次查询延迟？
2. 对交互式 BI 和批处理，自动暂停策略应如何区分？
3. 如何判断暂停窗口过短或过长？

## 参考资料

- [Working with Warehouses](https://docs.snowflake.com/en/user-guide/warehouses-tasks)
- [Warehouse Considerations](https://docs.snowflake.com/en/user-guide/warehouses-considerations)