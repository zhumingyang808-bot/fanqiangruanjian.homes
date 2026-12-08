# SEO 项目配置｜fanqiangruanjian.homes

- **正式域名**：`fanqiangruanjian.homes`
- **规范主机**：`https://fanqiangruanjian.homes`
- **中文品牌**：翻墙软件之家（简称 `FQRJ`）
- **品牌口号**：从一台设备开始，选好软件，用好订阅。
- **技术框架**：Astro 7 + TypeScript + Content Collections + `@astrojs/sitemap` + `@astrojs/rss` + Pagefind
- **部署目标**：Cloudflare Pages（`npm run build` → `dist`）
- **主推品牌与固定前六排序**：1. 快狸、2. 极连云、3. 光年梯、4. 大佬云、5. 光速云、6. 暮光加速；其余 24 家保持建库顺序稳定不变。
- **当前索引开关**：`src/data/site.ts` 读取 `import.meta.env.PUBLIC_INDEXABLE === 'true'`，默认预览态为 `false`。
