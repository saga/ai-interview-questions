# Snowflake Container Runtime：依赖、计算资源与成本

## 为什么 Notebook 在本地能跑，放进 Snowflake 后却缺包

数据科学家在笔记本电脑上训练一个图像分类模型，PyTorch、CUDA 和私有工具包都已安装。迁到 Snowflake Notebook 后，Kernel 启动成功，却找不到私有包；换成 GPU Runtime 后，训练速度也没有明显提升。

这里的 Container Runtime 不是把本地 Conda 环境原样上传。Snowflake Notebook 的 Container Runtime 由 Snowpark Container Services 提供，Python Kernel 运行在 Compute Pool，SQL 和 Snowpark 查询仍通过 Warehouse 执行。包版本、网络访问、硬件类型和运行费用需要分别管理。

## 先理解三种资源的分工

创建 Container Runtime Notebook 时，需要选择 Notebook 所属的 Database/Schema、Warehouse、CPU/GPU Runtime 版本和 Compute Pool：

- Runtime image 提供 Snowflake 验证过的基础 Python 环境和预装包。
- Compute Pool 提供 Notebook Kernel 和 Python 代码所需的 CPU、内存或 GPU 节点。
- Warehouse 执行 Notebook 中的 SQL/Snowpark 查询，也可能负责 Notebook 前端部分交互和结果渲染。

Snowflake 会在账户中提供系统级 CPU 和 GPU Compute Pool。一个计算节点同一时间每个用户只能运行一个 Notebook；若多个用户或多个 Notebook 并发运行，应根据容量设置 MAX_NODES，而不是把所有 Notebook 都挤在单节点上。

ACCOUNTADMIN、ORGADMIN 和 SECURITYADMIN 不能直接创建或拥有 Container Runtime Notebook，否则 Notebook 可能无法启动。应使用专门的 Notebook Owner Role，并按管理员安装步骤授予所需的 Notebook、Compute Pool 和 Warehouse 权限。

## 先用基础镜像，再决定是否加包

CPU 与 GPU Runtime 各自带有一组 Snowflake 验证过的基础 Python 包。先在 Notebook 中运行以下命令检查实际版本：

~~~python
!python --version
!pip freeze
~~~

从公共 PyPI 安装额外包，需要为 Notebook 配置 External Access Integration；私有包仓库也需要相应 Network Rule 和 EAI。不要把访问令牌写进 Notebook 或 Git，连接凭据应通过受控 Secret 传递。

如果某个包已经包含在基础 Runtime 镜像中，不能假定再执行 pip install 就能覆盖 Snowflake 预装版本。遇到版本冲突，先查 Runtime 镜像的预装清单，再判断是否需要更换受支持的 Runtime 版本、使用不同包或改为自定义 Snowpark Container Services 服务。不要通过反复安装碰运气。

## GPU 只有在计算确实跑到 GPU 上时才有价值

GPU Runtime 适合计算密集型的图像、深度学习或 LLM/VLM 工作负载，不意味着 Notebook 中所有 Python 代码都会自动加速。数据预处理、特征工程和 SQL 查询仍可能由 CPU 或 Warehouse 执行；如果训练前把大量数据反复 collect 到 Python，瓶颈可能在数据搬运而不是模型计算。

训练前确认运行时真的识别 GPU，并用代表性批次做端到端对比：

~~~python
import torch

print("CUDA available:", torch.cuda.is_available())
if torch.cuda.is_available():
    print("GPU count:", torch.cuda.device_count())
    print("GPU name:", torch.cuda.get_device_name(0))
~~~

然后分别记录预处理时间、数据传输时间、GPU 训练时间、模型保存时间和总耗时。只看 CUDA available 不足以证明 GPU 得到了有效利用；小批次或数据加载缓慢时，GPU 可能长期空闲。

## 依赖可复现还要固定输入和代码版本

同一个 Notebook 即使使用相同 Runtime，输入数据变化也会得到不同模型。训练交付应同时记录 Git Commit、Notebook 版本、Runtime 版本、Python 和包版本、Compute Pool 类型、输入数据 Snapshot 或批次 ID、参数和模型产物版本。

生产作业还需要明确失败后如何重跑。若使用临时下载文件或 Notebook 本地磁盘，必须检查它们在非交互会话中是否持久存在；长期数据应存入受控 Stage、表或外部存储，不要依赖 Kernel 本地目录。

## 成本不止来自 Warehouse

Container Runtime 同时可能产生 SPCS Compute Pool 和 Warehouse 费用。Compute Pool 节点在 IDLE、ACTIVE、STOPPING、RESIZING 状态仍会计费；处于 STARTING 或 SUSPENDED 状态不计这部分节点费用。Notebook 即便正在用 Compute Pool 跑 Python，也可能需要 Warehouse 支持 SQL、结果显示和前端交互。

开发时要在 Notebook 不再使用后 End session，避免 GPU 节点长时间空闲。排查成本要分别查看 SPCS 节点用量和 Warehouse Query History；只看 Warehouse Credits 会漏掉 Python Kernel 的计算开销。

Notebook Session 最长可连续运行七天，之后可能因 SPCS 维护而中断。长训练任务应把检查点、训练进度和中间产物持久化，不能把一个 Notebook Session 当作永不重启的服务。

## 适用边界

- SQL 聚合和一般数据转换优先使用 Warehouse/Snowpark，不必为了使用 Python 而增加 Compute Pool。
- 需要特殊 Python 包、GPU 或长时间计算时，再评估 Container Runtime。
- 若需要完全自定义 OS、入口进程或多个服务容器，应评估直接使用 Snowpark Container Services，而不是把 Notebook Container Runtime 当作任意 Docker 主机。
- 运行环境、包来源和 GPU 必须按目标账户与 Region 验证；不能从本地机器的配置推断可用性。

## 自测

1. Container Runtime 中 Python Kernel 和 SQL 查询分别由什么资源执行？为什么二者的费用要分开看？
2. Notebook 已经预装某个包，为什么 pip install 不一定能覆盖它的版本？
3. GPU Runtime 中 CUDA 可用，但总耗时没有改善。你还要测量哪些阶段？
4. 为什么长时间训练要定期保存检查点，而不是依赖 Notebook Session 一直运行？
5. 哪些工作仍然更适合直接交给 Warehouse，而不是切换到 Container Runtime？

## 参考资料

- [Notebooks on Container Runtime](https://docs.snowflake.com/en/developer-guide/snowflake-ml/notebooks-on-spcs)
- [Snowpark Container Services overview](https://docs.snowflake.com/en/developer-guide/snowpark-container-services/overview)
- [Working with compute pools](https://docs.snowflake.com/en/developer-guide/snowpark-container-services/working-with-compute-pool)
- [Snowpark Container Services costs](https://docs.snowflake.com/en/developer-guide/snowpark-container-services/accounts-orgs-usage-views)
- [Set up external access for Snowflake Notebooks](https://docs.snowflake.com/en/user-guide/ui-snowsight/notebooks-external-access)
