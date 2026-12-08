# 关键词与 URL 映射说明｜fanqiangruanjian.homes

完整 229 条关键词台账保存在内部文件 `_internal/keywords.csv`（含 `keyword_id, keyword, cluster, intent, target_url, page_type, priority, status`）。

## 核心大词集群映射

| 核心大词 / 主题 | 目标规范 URL | 页面类型 | 支撑下级内容 |
|-|-|-|-|
| 翻墙软件、翻墙工具、翻墙软件怎么选 | `/` | 首页入口 | 6 大导航、前六推荐、三步教程、FAQ |
| 翻墙软件推荐、机场推荐、机场排行榜 | `/ranking/` | 一级榜单专题 | 30 家 `/brands/<id>/`、`/pricing/` |
| 翻墙软件下载、代理客户端、Windows/Mac/Android/iOS 软件 | `/clients/` | 一级软件中心 | 9 篇客户端档案 + 客户端对比文章 |
| 机场套餐价格、月付/年付/不限时机场 | `/pricing/` | 商业比价专题 | `/trust/pricing-guide/`、`budget-airport-plans-comparison` |
| 机场订阅、Clash教程、小火箭教程 | `/guides/` | 一级教程中心 | 21 篇系统教程与软件/品牌对比 |
| 订阅403、节点超时、已连接打不开网页 | `/troubleshooting/` | 一级排障中心 | 20 篇故障排查指南 |
| 科学上网、代理协议、TUN模式、IEPL/IPLC、ChatGPT网络 | `/knowledge/` | 一级知识库 | 25 篇网络原理与场景科普 |
| 30 家品牌词（如 快狸、极连云、光年梯 等） | `/brands/<id>/` | 独立品牌评测 | 对应 `/go/<id>/`（`noindex` 服务直达） |
| 全站栏目索引 | `/sitemap/` | HTML 网站地图 | 链接全站全部可收录路由 |
