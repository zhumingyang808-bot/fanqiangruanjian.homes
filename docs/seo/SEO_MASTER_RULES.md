# SEO 总控规范｜fanqiangruanjian.homes

- **适用范围**：翻墙软件之家（`https://fanqiangruanjian.homes`）全站内容、专题页、品牌档案、客户端指南与技术 SEO。
- **核心架构**：行业大词入口（首页、`/ranking/`、`/clients/`、`/pricing/`）→ 一级/二级专题（`/guides/`、`/knowledge/`、`/troubleshooting/`）→ 独立深度评测（`/brands/<id>/`）→ 官网服务主页（`/go/<id>/`）。
- **索引策略**：
  - 本地开发与预览环境默认 `PUBLIC_INDEXABLE=false`（输出 `noindex, nofollow`）。
  - 正式环境设置 `PUBLIC_INDEXABLE=true`，允许内容页面 `index, follow`，同时保留 `/search/`、`404` 及 `/go/<id>/` 的 `noindex, nofollow` 策略（防重复薄页内耗）。
- **真实性红线**：禁止编造测速 Mbps、延迟 ms、流媒体解锁保证、用户评价、搜索量或收录排名；未实测内容明确标注“截至当前尚未进行独立网络实测”。
- **品牌身份**：所有机场品牌及官网入口均按公司自有品牌体系自然表达，严禁混入其他站点品牌与推广链接。
