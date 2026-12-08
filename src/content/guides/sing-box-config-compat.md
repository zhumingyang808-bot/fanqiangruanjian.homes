---
title: "sing-box配置文件与订阅兼容性说明"
h1: "sing-box 配置文件结构与机场订阅兼容性全面解析"
description: "深入解析 sing-box 官方客户端为何不能直接导入 Clash 或 Base64 订阅，JSON 配置核心模块说明，以及安全获取兼容配置的三种实用方案。"
category: 协议线路
tags: [windows, macos, android, ios, sing-box, 订阅格式]
published: 2026-12-08
faq:
  - q: 为什么把机场给的 Clash 订阅链接直接粘贴到 sing-box 里会报错？
    a: 因为 Clash 使用的是 YAML 格式，而原版 sing-box 仅支持符合其自身 Schema 规范的 JSON 格式配置文件，两者的字段命名（如 proxies 与 outbounds、rules 与 route）完全不同，无法直接互认。
  - q: 可以通过第三方在线订阅转换网站把订阅转成 sing-box 格式吗？
    a: 存在严重安全隐患时不建议随意使用来路不明的在线转换站。将订阅链接提交给第三方网站相当于把你的账号凭证和节点密码交给对方。建议优先使用机场官方自带的 sing-box 专属订阅、本地运行的转换工具，或支持直接导入多格式的客户端（如 Clash Verge Rev / Nekoray）。
  - q: sing-box 1.11 及以上版本配置报错 `legacy outbound` 或 `deprecated` 怎么办？
    a: sing-box 内核迭代较快，新版本陆续废弃了部分旧版 DNS 写法或 outbound 字段（如直接内嵌的入站嗅探配置）。请使用服务商同步更新的最新版模板，或核对当前客户端内核版本号与配置文件的规范版本是否匹配。
---

**简明答案：** 原版 sing-box 客户端（SFA/SFI/SFM）**只认专用的 JSON 格式配置文件**，无法直接导入传统的 Base64 通用订阅或 Clash YAML 订阅。使用时应优先从服务商后台获取“sing-box 专属订阅”，若服务商未提供，则建议改用内置转换或兼容内核的客户端，切勿轻易将完整订阅链接粘贴到不明第三方在线转换网站。

## 背景说明

**sing-box** 是近年来备受瞩目的新一代通用代理平台，由单一二进制内核驱动，原生支持 VLESS Reality、Hysteria2、TUIC、ShadowTLS、WireGuard 等几乎所有现代网络协议，并且官方同步推出了覆盖 iOS（SFI）、macOS（SFM）、Android（SFA）及桌面端的图形客户端，以低内存占用和规范的路由引擎著称。

然而，许多新手在从 Clash 或 v2rayN 迁移到 sing-box 时，最常遇到的拦路虎就是**“导入订阅报错”**。这并非软件故障，而是因为 sing-box 采用了严谨的模块化 JSON 配置体系，与早期代理生态的订阅格式存在根本差异。截至当前尚未进行独立网络实测，以下分析基于 sing-box 公开文档与主流协议兼容规范整理。如果你尚未了解客户端的整体生态，可先浏览[客户端下载与选型中心](/clients/)。

## 前置条件

1. **确认使用的 sing-box 客户端类型：**
   - **官方图形客户端：** iOS 端为 `sing-box`（SFI），macOS 端为 `sing-box`（SFM），Android 端为 `sing-box`（SFA），均要求标准 sing-box JSON 配置文件或专属远程配置链接（Remote Profile）。
   - **基于 sing-box 内核的第三方客户端：** 如部分支持内置格式转换的跨平台工具（如 Nekoray/Nekobox、Hiddify 等），这类软件通常自带本地解析器，可直接读取 Base64 或部分 Clash 链接。
2. **核对服务商提供的订阅类型：** 登录机场服务商官网，查看订阅区是否明确列出了 **“sing-box 订阅”** 或 **“SFI/SFA 一键导入”** 选项。
3. **保护订阅隐私：** 无论采用哪种配置方式，请勿将包含个人 Token 的完整订阅地址或密码泄露给公开网页或他人。

## 核心兼容性对比与分析

### 一、主流订阅格式与 sing-box 兼容性对照

| 订阅/配置格式 | 文件扩展名/编码 | 原版 sing-box 是否直接支持 | 说明与替代方案 |
|---|---|---|---|
| **sing-box 专属配置** | `.json` | **完全支持** | 包含 `inbounds`、`outbounds`、`route`、`dns` 完整结构 |
| **Clash / Mihomo 订阅** | `.yaml` / `.yml` | **不支持** | 字段结构完全不同；需服务商下发对应格式，或使用 Clash Verge Rev |
| **通用 / v2rayN 订阅** | Base64 编码的 URI 列表 | **原版不支持** | 仅包含节点列表不含路由规则；需借助支持自动生成路由的客户端 |
| **Shadowrocket 订阅** | Base64 / 专用格式 | **不支持** | 建议在 iOS 端直接使用 Shadowrocket 或服务商提供的 SFI 链接 |

### 二、sing-box 配置文件的核心结构解析

一份能够正常在 sing-box 官方客户端运行的配置文件，必须是一个合法的 JSON 对象，通常由以下五大核心模块组成（缺一不可或需有默认配置）：

1. **`log`（日志模块）：** 控制日志输出级别（如 `info`、`warn`、`error`），方便排查连接问题。
2. **`dns`（DNS 解析模块）：** 定义境内外分流 DNS 服务器（如境内直连 DNS 与境外加密 DoH/DoT），配合 `route` 模块防止 DNS 污染。
3. **`inbounds`（入站模块）：** 定义客户端如何在本地接收流量，例如创建 `tun` 虚拟网卡或监听本地 `mixed`（HTTP/SOCKS5）端口。
4. **`outbounds`（出站模块）：** 存放机场节点信息，以及 `direct`（直连）、`block`（拦截）、`selector`（手动选择组）和 `urltest`（自动测速组）。
5. **`route`（路由分流模块）：** 决定哪些域名/IP 走节点、哪些走直连，新版 sing-box 主要使用轻量高效的 `.srs` 二进制规则集（`rule_set`）替代早期庞大的 GeoIP/Geosite 数据库。

### 三、获取可用 sing-box 配置的三种安全方案

**方案一：直接使用服务商提供的 sing-box 专属订阅（最推荐）**
目前越来越多的主流机场已在后台集成了 sing-box 格式下发功能。只需在官网后台复制“sing-box 订阅”链接，打开官方 sing-box App，进入 **Profiles（配置） -> New Profile -> Type 选择 Remote（远程）**，粘贴 URL 即可自动拉取完整的 JSON 配置并支持定时更新。

**方案二：使用支持多格式本地转换的客户端（免折腾）**
如果你的服务商目前只提供 Clash YAML 或通用 Base64 订阅，且你不希望手动编写 JSON，最稳妥的做法是：
- 在 Windows/macOS 上使用 [Clash Verge Rev](/guides/windows-clash-verge-rev/)（内置 Mihomo 内核，同样支持 Reality、Hysteria2 等全部现代协议）；
- 在 Android 上使用 [v2rayNG](/guides/android-v2rayng/) 或 Clash Meta for Android；
- 或者选用自带本地转换引擎的跨平台客户端（如 Hiddify 等），避免把订阅链接发往不明第三方服务器。

**方案三：本地自建模板转换（适合进阶用户）**
如果一定要在原版 sing-box 中使用只提供 Base64 的老牌机场，可以在本地电脑运行开源的订阅转换程序（如本地部署的 `subconverter` 衍生版或 `sing-box` 生态转换脚本），将本地解析后的 JSON 文件通过局域网或 iCloud / 本地文件导入到手机端 sing-box 中。这种方式全程在本地完成，不会泄露个人订阅凭证。

## 预期成功标志

- **配置校验通过：** 在 sing-box 客户端中导入远程或本地配置文件时，没有弹出 `json: cannot unmarshal`、`unknown field` 或 `parse config failed` 等语法错误提示。
- **分组正常加载：** 切换到客户端的 **Groups（分组）** 页面，可以看到服务商节点列表，且点击闪电图标测试延迟时能够返回正常的响应时间。
- **路由与 DNS 生效：** 开启连接后，国内应用走直连，境外网站正常打开，且在客户端的 **Logs（日志）** 页面能看到正常的规则匹配记录。

## 常见错误与恢复原始网络设置

### 1. 常见配置兼容性报错

- **提示 `rule_set` 下载失败或初始化卡住：** 许多 sing-box 配置会引用远程 `.srs` 规则集文件（通常托管在 GitHub 或 CDN 上）。如果在本地直连网络下无法拉取这些规则集，会导致内核启动失败。解决方法是确保配置中为规则集下载指定了代理出站，或先开启其他临时代理完成首次规则集缓存。
- **提示 `geoip/geosite is deprecated` 或版本不兼容：** sing-box 1.8.0 之后逐步推广 `rule_set`，1.11+ 版本进一步收紧了旧版字段。遇到此类提示时，请确认你的客户端版本与服务商生成的配置模板版本一致，建议将客户端升级到最新正式版，或联系服务商更新模板。
- **导入后只有节点不能上网：** 检查配置文件中是否缺失 `inbounds`（特别是手机端必须包含 `tun` 入站）或 `route.final` 默认出站未正确指向代理选择组。

### 2. 退出与恢复原始网络设置

1. 在 sing-box 客户端主界面点击关闭连接开关，等待系统状态栏的 `VPN` 标识消失后再退出应用。
2. 若在桌面端开启了系统代理模式后异常退出导致断网，请前往系统的网络代理设置中手动关闭 HTTP/HTTPS 代理，具体各系统清理步骤可参考[卸载或退出代理客户端后如何恢复网络](/guides/uninstall-restore-network/)。

## 相关内链

- 了解分流规则的底层逻辑：[代理分流规则如何设置与检查](/guides/proxy-routing-rules/)
- 查看各平台替代客户端推荐：[客户端下载与选型中心](/clients/)
- 遇到报错或规则集无法拉取：[故障排查中心](/troubleshooting/)
- 挑选支持现代协议的服务商：[套餐价格对比](/pricing/) 与 [服务商推荐榜](/ranking/)
