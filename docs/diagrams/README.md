# Diagram Design

SAP 和 Snowflake 教程中的架构、数据流、语义模型、权限与恢复图由 [diagram-design](https://github.com/cathrynlavery/diagram-design) 的视觉规范制作。

## 交付约定

- `docs/diagrams/<diagram-id>.html` 是每张图的独立、自包含 HTML 源文件，内含 inline SVG 和响应式滚动容器。
- `docs/diagrams/index.html` 是源文件画廊，便于集中预览。
- `public/diagrams/*.svg` 是从 HTML 源文件中导出的矢量图，教程使用站点根路径 `/diagrams/*.svg` 引用。
- 采用已由用户确认的 Diagram Design 默认皮肤：paper `#f5f5f5`、ink `#2d3142`、muted `#4f5d75`、accent `#bf4520`、link `#2e5aa8`。
- 中文使用 Noto Sans SC、PingFang SC、Microsoft YaHei 系统字体栈；SVG 不依赖外部字体、脚本或远程资源。
- 图示只用于解释系统边界、执行顺序、关系基数、权限决策和故障恢复，不按文章数量机械配图。

## 当前覆盖

SAP：S/4HANA 请求路径、身份与授权边界、数据迁移控制闭环、运行监控与业务恢复。

Snowflake：平台服务边界、Raw/Curated/Product 分层、Semantic View 逻辑模型、Row Access Policy、Cortex Agent 权限边界、Task DAG 与失败恢复。

## 验证

`npm run learning:content-check` 会额外执行 diagram audit，检查每篇图示引用对应的 SVG、HTML 源画廊、可访问性元数据、自包含内容、默认皮肤以及两条学习路线的最低图示覆盖数。
