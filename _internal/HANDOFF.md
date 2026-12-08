# 交接说明（不参与构建，供后续模型续做）

域名：fanqiangruanjian.homes · 站名：翻墙软件之家 · 规范：Antigravity 通用博客工程资料库 V7.0
主定位：以"翻墙软件"（客户端）为入口 → 教程/排障 → 机场套餐对比 → 品牌页转化。

## 已完成（Phase 03–04 + 12 基础）
- Astro 7 + TS + 内容集合 + Sitemap + RSS + Pagefind；`npm.cmd run build`（需 `$env:ASTRO_TELEMETRY_DISABLED='1'`）
- 主题：墨绿 #0f2a2e + 信号橙 #e8622c + 纸色底，`src/styles/global.css`
- 布局 `src/layouts/Base.astro`：title/description/canonical/OG/robots、JSON-LD（Organization、WebSite+SearchAction、BreadcrumbList + 页面自定义）、导航（悬停桥/点击/Esc/手机折叠）、三栏页脚
- 页面：首页、/ranking/、/pricing/（按月付/年付/一次性分组）、/brands/[id]/（30 个）、/guides/、/guides/[slug]/（目录+FAQ+相关阅读）、/search/、/about/、/methodology/、/privacy/、404、robots.txt、rss.xml
- 品牌数据：`src/data/brands.json`（30 家，前六固定，其余 2026-12-08 一次性随机并固定）

## 索引开关
默认 noindex（预览）。正式构建：`npm.cmd run build:prod`（PUBLIC_INDEXABLE=true）。未经授权不发布。

## 写文章
`src/content/guides/*.md`，frontmatter 见 `src/content.config.ts`。
- category: 入门 | 客户端 | 协议线路 | 故障排查 | 评测 | 选购
- tags 用 windows/macos/android/ios 驱动首页"按设备"筛选
- 品牌评测：加 `brand: <brands.json 的 id>`，自动嵌入 /brands/<id>/ 页面（guides 下也会有独立 URL，如不需要可设计为 canonical 指向品牌页）
- `faq:` 字段会自动输出 FAQPage 结构化数据（须在页面可见）
- 现有样板：`fanqiang-ruanjian-vs-jichang.md`（需扩写或替换）

## 待办（按优先级）
1. 前六品牌深评（快狸、极连云、光年梯、大佬云、光速云、暮光加速），再覆盖其余 24 家
2. /ranking/、/guides/ 页面中的 `TODO(内容模型)` 一级专题正文
3. 客户端教程（Windows/macOS/Android/iOS）与 ≥15 篇知识文章
4. about 页填入真实联系方式；如有授权 Logo 再替换
5. 多宽度移动端回归、链接检查

## 数据待核实（已在页面标"待核实"）
- 极连云 jly888 / JLY888、光年梯 gnt80 / GNT80 大小写差异
- EdgeNova（xk808）、速界（sujie888）：正文写"暂无"，末尾汇总给码
- 环球梯与神行加速邀请码相同 ah9JbqpX
- 榴莲云链接为 HTTP；飞猫链接含双斜杠（原样保留）
- 快狸年付仅有月均 8 元；大佬云、暮光加速、唯兔云、无忧链接缺流量
- U1S1、灵猫原文"一次性月流量"，按一次性总量展示
