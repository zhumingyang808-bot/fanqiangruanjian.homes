---
title: "代理客户端配置文件基础：YAML 与 JSON 核心字段入门"
description: "零基础入门代理客户端配置文件，对比 Clash/Mihomo（YAML）与 sing-box（JSON）的核心结构，拆解入站、出站节点、代理组、DNS 与分流规则字段的含义。"
h1: "代理客户端配置文件基础：YAML 与 JSON 核心字段入门"
topic: "分流与DNS"
tags:
  - 分流与DNS
  - 配置文件
  - YAML
  - JSON
  - Mihomo
  - sing-box
published: 2026-12-08
faq:
  - q: "普通用户需要自己从头手写 YAML 或 JSON 配置文件吗？"
    a: "通常不需要。主流机场订阅链接会自动为您的客户端下发一份完整可用的配置文件。了解核心字段的意义，主要是为了在遇到特定网站分流异常、需要手动追加自定义规则或切换 DNS 模式时，能够看懂并安全微调配置。"
  - q: "为什么同一份机场订阅，导入 Clash Verge Rev 是 YAML，而导入 sing-box 却变成了 JSON？"
    a: "因为底层代理内核的语法规范不同。Clash（及 Mihomo 内核）原生采用缩进敏感的 YAML 格式，而 sing-box 与 Xray-core 原生采用严格括号匹配的 JSON 格式。订阅服务端或客户端内置的转换模块会根据请求标识返回对应格式。"
  - q: "手动修改 YAML 或 JSON 配置文件后，客户端提示解析失败（Parse Error）怎么办？"
    a: "YAML 对空格缩进极其敏感（只能用空格，不能用 Tab 键，且冒号后必须保留一个空格）；JSON 则对花括号、方括号和末尾多余的逗号非常敏感。修改前建议先备份原文件，并使用在线或本地格式校验工具检查语法。"
  - q: "在配置文件里看到 proxies 和 proxy-groups，它们有什么区别？"
    a: "proxies（出站节点列表）存放的是一个个具体的服务器连接信息（如香港节点、日本节点）；proxy-groups（代理组/策略组）则是把这些节点打包分组，方便您在客户端界面上按地区、用途或自动测速来切换。"
---

**直接结论：无论是 Mihomo/Clash 使用的 YAML 配置，还是 sing-box/Xray 使用的 JSON 配置，其核心逻辑都完全一致——均由“入站监听（Inbound）”“节点出站（Outbound）”“策略分组”“DNS 模块”和“路由分流规则（Rules）”五大区块组成；看懂这五个核心字段，就能自主完成绝大部分分流定制与故障排查。**

很多用户打开客户端的“编辑配置文件”页面时，面对成百上千行的代码会感到无从下手。其实，大多数长度惊人的配置文件之所以显得复杂，只是因为里面罗列了几十个节点和上千条域名规则，真正的“骨架结构”只有寥寥几个核心区块。

---

## YAML 与 JSON 格式的直观对比

目前桌面端与移动端最主流的两大开源代理内核分别采用不同的配置文件语言：

| 对比维度 | YAML（Mihomo / Clash 系） | JSON（sing-box / Xray 系） |
| :--- | :--- | :--- |
| **常见客户端** | [Clash Verge Rev](/clients/clash-verge-rev/)、[Stash](/clients/stash/)、[FlClash](/clients/flclash/) | [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[v2rayN](/clients/v2rayn/)（部分内核） |
| **层级表达方式** | 依靠每行开头的**空格缩进**与 `-` 列表符号 | 依靠大括号 `{}`（对象）和方括号 `[]`（数组） |
| **可读性与注释** | 支持用 `#` 添加注释，结构紧凑，适合人工阅读微调 | 标准 JSON 不支持注释（部分内核支持 JSONC 扩展），格式极其严谨 |
| **常见语法踩坑点** | 误用 Tab 制表符、冒号后漏掉空格、缩进对齐错位 | 漏写逗号、最后一行多写了逗号、引号未成对闭合 |

如果希望了解图形客户端与底层内核之间的演进关系，可参考 [Clash、Mihomo 与各大 GUI 客户端的关系](/knowledge/clash-mihomo-gui-relation/)，以及 [不同格式订阅的区别（Base64 / Clash YAML / sing-box JSON）](/knowledge/subscription-format-differences/)。

---

## 配置文件的五大核心区块拆解

为了方便理解，我们将两类配置中最核心的字段按功能一一对应拆解：

### 1. 入站监听与基础运行参数（Inbound / General）
这部分决定了客户端在您本地电脑或手机上“怎么接收流量”。
- **YAML 常见字段**：`mixed-port: 7890`（混合代理端口，同时支持 HTTP 和 SOCKS5）、`allow-lan: false`（是否允许局域网其他设备连接）、`mode: rule`（默认运行模式，如规则/全局/直连）、`ipv6: false`（是否启用 IPv6 处理）、`tun:`（虚拟网卡模式开关与配置）。
- **JSON（sing-box）常见字段**：`"inbounds"` 数组中的 `"type": "tun"` 或 `"type": "mixed"`，定义了本地监听端口或虚拟网卡网段。

### 2. 出站节点列表（`proxies` / `outbounds`）
这里存放着机场或自建服务器的具体连接参数。每一条记录代表一个可用节点，包含节点名称、协议类型（如 `ss`、`trojan`、`vless`、`hysteria2`）、服务器地址、端口及密码/UUID 等加密凭据。
- 在 **YAML** 中，节点列表放在 `proxies:` 下方；
- 在 **JSON** 中，所有节点（包括直连 `direct`、拦截 `block` 和具体代理节点）统一放在 `"outbounds"` 数组中，并通过 `"tag"`（标签名）来区分。

### 3. 策略组 / 代理分组（`proxy-groups` / `selector` / `urltest`）
策略组是让客户端变得好用的灵魂模块，它把零散的节点组织成“开关”。常见类型包括：
- **手动选择（`select` / `selector`）**：在界面上提供一个下拉或网格列表，由您手动点选具体节点或切换子分组（例如“节点选择”组）。
- **自动测速（`url-test` / `urltest`）**：客户端定期向指定测试地址发包，自动选择当前响应最快的节点。
- **故障转移（`fallback`）**：按顺序测试节点，只有当前排第一的节点彻底不可用时，才自动切换到下一个备用节点。
- **用途分组**：例如专门分出“AI 工具组”“流媒体组”，方便单独指定美国或新加坡节点，而不影响日常网页浏览。

### 4. DNS 解析区块（`dns`）
负责接管域名解析，防止 DNS 污染与泄漏。常见核心字段包括：
- `enhanced-mode`（YAML）或 DNS 策略规则：决定采用 `fake-ip` 还是 `redir-host` 模式；
- `nameserver`：通常填写国内公共 DNS（如阿里、腾讯 DNS），用于高速解析国内直连域名；
- `fallback` / 境外加密 DNS：填写 DoH 或 DoT 地址，用于准确解析境外域名；
- `fake-ip-filter`：列出必须跳过 Fake-IP 的特殊域名（如局域网域名、部分游戏或认证域名）。

### 5. 路由分流规则（`rules` / `route.rules`）
分流规则采用**自上而下逐条匹配（First Match）**的原则——一旦某个请求命中了上面的某条规则，就会立即按该规则执行，不再往下继续匹配。

常见规则关键词含义：
- `DOMAIN` / `DOMAIN-SUFFIX` / `DOMAIN-KEYWORD`：按完整域名、域名后缀（如 `google.com`）或关键词匹配。
- `IP-CIDR` / `GEOIP`：按目标 IP 网段或国家代码（如 `GEOIP,CN,DIRECT` 表示中国大陆 IP 直连）匹配。
- `RULE-SET`：引用外部托管的大型规则集文件（如广告拦截列表、流媒体域名列表）。
- `MATCH`（YAML）或 `final`（JSON）：兜底规则，写在最末尾，所有前面未命中的流量统一按此策略走（通常是走主代理分组）。

---

## 现实限制与修改建议

截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。在接触和修改配置文件时，请务必留意以下限制：

- **订阅更新会覆盖本地手动修改**：如果您在客户端里直接“编辑”由机场订阅 URL 下载下来的配置文件，下次点击“更新订阅”时，所有手改内容都会被远程下发的新配置覆盖。**正确做法**是使用客户端提供的“覆写（Override / Script）”或“自定义规则追加”功能，把自己的规则独立挂载在订阅之外。
- **切勿泄露配置中的节点凭据**：配置文件的 `proxies` 或 `outbounds` 区块里包含服务器地址、端口和密码/UUID。如需向他人求助排查分流问题，只截取 `rules` 或 `dns` 区块并打码敏感信息即可，切勿将完整配置文件或订阅链接直接发到公开论坛。
- **不同内核版本存在字段废弃差异**：例如旧版 Clash 与新版 Mihomo、sing-box 1.11 与 1.12 之间，部分路由或 DNS 字段写法会有调整。如需跨平台迁移，可参考 [sing-box 配置与通用客户端兼容说明](/guides/sing-box-config-compat/)。

---

## 下一步行动

1. **掌握规则分流逻辑**：阅读 [规则模式和全局模式应该如何理解](/knowledge/rule-mode-vs-global-mode/) 与 [代理分流规则实战教程](/guides/proxy-routing-rules/)，学会编写或覆写自定义规则。
2. **理解 DNS 区块作用**：前往 [DNS 解析是什么？为什么会影响网络访问与分流准确性？](/knowledge/dns-resolution-explained/)，深入理解 `fake-ip` 与 `nameserver` 的配合逻辑。
3. **选择适合的客户端**：前往 [客户端目录](/clients/)，查看不同客户端对 YAML、JSON 配置及可视化规则覆写的支持情况。
