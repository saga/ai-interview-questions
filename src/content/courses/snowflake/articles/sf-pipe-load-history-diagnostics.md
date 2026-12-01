# Snowpipe 加载历史与失败诊断

对象存储里可以看到新文件，Snowpipe 却没有加载记录。可能原因包括通知集成未收到事件、Stage 路径不匹配、Pipe 被暂停、文件格式解析失败或权限不足。仅检查目标表行数无法定位问题，应沿着文件交付到目标表写入的链路逐段排查。

## 把摄取链路拆成四段

1. **文件交付**：对象是否存在、路径和命名是否符合约定；
2. **通知**：云事件是否送达 Snowflake 配置的 Notification Integration；
3. **Pipe**：COPY 定义、Stage 和 File Format 是否正确；
4. **目标表**：列映射、转换、业务规则和执行权限是否允许写入。

每一段都要有独立证据。通知到达不代表文件成功加载；Pipe 存在不代表它处于运行状态。

## 先查加载历史

可使用 COPY_HISTORY 或相关 Information Schema / Account Usage 视图查看文件、加载时间、错误和状态。注意不同视图的时间范围和延迟不同。对近期问题优先使用适合实时排查的接口，再用长期历史做趋势分析。

## 典型故障处理

文件未发现：检查 Stage URL、目录前缀和云端对象权限。没有通知：检查事件订阅、队列和 Notification Integration。解析失败：对照 File Format、编码、分隔符和坏行策略。目标表未写入：检查列映射、转换表达式和执行角色权限。

修复后不要盲目重复上传。先确认文件是否已被加载，选择安全的重新处理路径，并记录文件标识和 Query ID。

## 案例：文件到达量突然下降

按时间窗口检查 Pipe Usage 和 COPY History，再对照 Stage 文件清单、通知集成状态与最近一次成功加载时间，判断问题发生在文件产生、事件通知、Pipe 执行还是文件格式解析。若文件已被标记处理但行数为零，还要检查 COPY 结果和错误明细，避免重复投递造成二次加载。

## 运行治理

为每条 Pipe 记录 Owner、源路径、目标表、文件格式、通知集成、刷新/延迟目标和告警联系人。对金融交易文件，还应按批次记录文件数、记录数、金额控制总额和加载结果。

## 自测

1. 是否按文件、通知、Pipe 和目标表分层排查？
2. 是否区分近期历史与长期计量视图？
3. 重试前是否确认文件是否已加载？
4. 是否有批次控制总额和责任人？

## 参考资料

- [Snowpipe Introduction](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro)
- [Load History](https://docs.snowflake.com/en/user-guide/data-load-determining-load-status)
