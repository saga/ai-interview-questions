# 时间序列异常检测：训练窗口、阈值与人工复核

## 为什么模型会把促销日标成异常

零售团队用过去三个月的每日销售额训练异常检测模型。模型把大型促销日标记为异常，值班人员却知道那是正常活动。模型找到的是“偏离历史预测区间”的点，不一定是业务上需要处理的故障。

异常检测的工作不是替企业定义什么是问题，而是根据历史数据建立一个预期范围，再标记落在范围之外的观测值。训练窗口、标签、外生变量（预测目标之外、但会影响预测结果的输入因素，例如天气、促销和节假日）和预测区间决定了哪些偏差更容易被发现。

## 先准备适合训练的数据

Snowflake 的 ANOMALY_DETECTION 模型属于 Snowflake ML Functions。训练数据至少需要时间戳和数值目标列。最好采用等间隔时间序列，例如每小时或每天一条记录；训练可以处理部分缺失、重复和未对齐时间点，但输入质量仍会影响模型效果。

对每条序列，主要算法至少需要 12 个观测点。时间戳最小粒度为一秒，季节性成分最小粒度为一分钟。多序列场景可以使用 SERIES_COLNAME，将门店、设备或地区等序列标识放在 VARIANT 列中；每条序列都应有足够的历史样本。

如果知道哪些历史点是真正异常，可提供 Boolean 标签列；没有标签时，LABEL_COLNAME 传空字符串。训练窗口应尽量代表正常运营状态。促销、节假日、停机、数据延迟等已知事件，可以通过标签或外生变量表达。标签告诉模型哪些历史点已知异常；外生变量则告诉模型哪些外部条件会影响正常销量。不能把这两类信息混为一谈，也不能把已知异常无差别地混入“正常历史”。

## 创建模型并对后续数据检测

以下示例用每日销售额训练单序列模型：

~~~sql
ALTER SESSION SET AUTOCOMMIT = TRUE;

CREATE OR REPLACE SNOWFLAKE.ML.ANOMALY_DETECTION
  DAILY_SALES_AD (
    INPUT_DATA => TABLE(
      SELECT EVENT_TS, NET_SALES
      FROM ANALYTICS.MART.DAILY_SALES
      WHERE EVENT_TS < '2026-11-01'::TIMESTAMP_NTZ
    ),
    TIMESTAMP_COLNAME => 'EVENT_TS',
    TARGET_COLNAME => 'NET_SALES',
    LABEL_COLNAME => ''
  );
~~~

创建模型前需要开启 AUTOCOMMIT。模型对象会根据输入历史训练；现有模型是不可变的，不能把新数据追加到旧模型继续训练。需要更新时，应创建新模型对象并在模型登记记录中保存训练窗口、输入数据版本和训练时间。

使用模型检测训练窗口之后的数据：

~~~sql
SELECT *
FROM TABLE(
  DAILY_SALES_AD!DETECT_ANOMALIES(
    INPUT_DATA => TABLE(
      SELECT EVENT_TS, NET_SALES
      FROM ANALYTICS.MART.DAILY_SALES
      WHERE EVENT_TS >= '2026-11-01'::TIMESTAMP_NTZ
    ),
    TIMESTAMP_COLNAME => 'EVENT_TS',
    TARGET_COLNAME => 'NET_SALES',
    CONFIG_OBJECT => OBJECT_CONSTRUCT('prediction_interval', 0.99)
  )
);
~~~

检测输入的时间戳必须晚于训练数据中的时间戳。该模型检测的是测试数据，不会回头为训练数据逐点生成异常标记。需要回测历史时，应使用按时间滚动的训练/测试切分，多次训练并分别评估，不能让同一段测试数据进入训练窗口。

## 如何理解预测区间和返回结果

DETECT_ANOMALIES 会返回 TS、Y、FORECAST、LOWER_BOUND、UPPER_BOUND、IS_ANOMALY、PERCENTILE 和 DISTANCE 等列。真正的判断依据是观测值是否落在预测区间外，而不是单看 DISTANCE。

prediction_interval 默认是 0.99。值越高，模型越宽容，通常标记更少异常；值调低，区间变窄，标记会更严格。不要把 0.99 当成每个业务场景都正确的阈值，应在有人工确认结果的历史样本上比较误报和漏报。

如果模型使用天气、广告活动、节假日等外生变量，检测时也必须提供测试时间点的对应变量值。若模型训练时包含了天气特征，而线上预测阶段没有未来天气数据，便不能直接复用同一检测流程。

## 先评估再接入告警

将模型接入生产前，先保留一段按时间顺序排列的回测集。为每个被标记的点记录实际业务结果：是数据采集异常、设备故障、交易量变化，还是已知促销活动。根据误报率、漏报成本和人工调查容量调整 prediction_interval。

可以把模型结果写入异常明细表，再用业务规则筛选高风险候选。例如连续多个时间点异常、异常幅度超过业务阈值、且不是已登记活动窗口时，再发送告警。单个异常点不应直接触发删除数据、暂停客户或关闭生产任务。

模型评估和解释方法可以帮助理解预测误差与特征影响，但不能代替业务 owner 确认根因。模型发现“异常”只回答偏离了预期，不回答为什么发生。

## 模型运行的硬限制

- 不要用训练数据中已经发生的极端故障来定义正常范围；已知异常应使用标签或从训练窗口隔离。
- 每条时间序列至少需要 12 个观测点才能运行主要算法；样本不足时结果会退化为简单预测。
- 测试数据的时间戳必须严格晚于训练窗口，不能用它在训练期内做同一模型的历史检测。
- 模型不支持增量更新、模型版本管理、跨 Role 或跨 Account 共享，也不能通过 Schema/Database Clone 保留模型对象。
- Snowflake 可能在常规发布过程中改进底层算法；旧模型仍使用其训练时版本，新模型应重新回测。

## 自测

1. 促销日被模型标为异常，为什么不能直接把该记录当成数据错误删除？
2. 为什么异常检测的测试数据时间戳必须晚于训练窗口？
3. prediction_interval 从 0.99 降到 0.95，通常会怎样影响异常标记数量？
4. 模型使用了天气作为外生变量，检测未来数据时为什么也必须提供天气变量？
5. 模型训练后数据分布发生变化，为什么需要重新训练一个模型对象，而不是更新原模型？

## 参考资料

- [Anomaly Detection with Snowflake ML Functions](https://docs.snowflake.com/en/user-guide/ml-functions/anomaly-detection)
- [CREATE SNOWFLAKE.ML.ANOMALY_DETECTION](https://docs.snowflake.com/en/sql-reference/classes/anomaly-detection/commands/create-anomaly-detection)
- [DETECT_ANOMALIES method](https://docs.snowflake.com/en/sql-reference/classes/anomaly-detection/methods/detect-anomalies)
- [Time-series preprocessing for real-world data](https://docs.snowflake.com/en/user-guide/ml-functions/preprocessing)
