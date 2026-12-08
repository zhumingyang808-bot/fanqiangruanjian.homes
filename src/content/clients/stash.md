---
title: "Stash 客户端指南：iOS 与 macOS 上的 Clash 规则兼容代理软件"
h1: "Stash：苹果生态的 Clash 规则代理客户端"
description: "介绍 Stash 在 iOS 与 macOS 平台的定位、App Store 官方购买渠道、Clash YAML 兼容特性、规则覆写与脚本、备份同步及隐私提醒。"
kind: "图形客户端"
platforms:
  - iOS
  - macOS
developer: "Stash"
repo: "https://apps.apple.com/app/stash-rule-based-proxy/id1596063349"
license: "商业软件（买断制）"
status: "持续维护"
checked: "2026-12-08"
tags:
  - ios
  - macos
  - stash
  - clash
published: 2026-12-08
faq:
  - q: "Stash 和 Shadowrocket（小火箭）怎么选？"
    a: "如果你平时在电脑上用 Clash Verge Rev 或 FlClash，习惯 Clash YAML 策略组与规则文件，选 Stash 可以无缝复用同一套订阅和规则；如果追求更低的价格、单节点简洁管理或兼容更多小众协议，Shadowrocket 也是常见选择。"
  - q: "iOS 买过 Stash 后，Mac 上需要重新购买吗？"
    a: "Stash 在 App Store 采用分平台或组合包销售模式，具体以当前 App Store 页面显示的购买项目为准（iOS 版与 macOS 桌面版在商店中可能分别计费或提供优惠捆绑）。"
  - q: "Stash 可以直接导入 Clash 订阅吗？"
    a: "可以。Stash 的核心设计就是兼容 Clash（及 Mihomo）YAML 配置文件，可直接导入服务商提供的 Clash 订阅链接。"
  - q: "国区 App Store 能下载 Stash 吗？"
    a: "不能。需要切换至美区、港区或其他海外区 Apple ID 才能在 App Store 搜索并购买下载。"
---

**简明答案：** Stash 是专为苹果生态（iOS、iPadOS、macOS、tvOS）打造的商业买断制代理客户端，核心优势在于**原生兼容 Clash YAML 配置文件与策略组生态**，让习惯桌面端 Clash 规则的用户在 iPhone 和 Mac 上获得几乎一致的分流体验。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

在 iOS 平台上，早期客户端大多采用各自独立的配置语法（如 `.conf` 格式），与桌面端主流的 Clash YAML 格式并不互通。Stash 的定位就是填补这一空白——它由独立团队用 Swift 原生开发，深度适配苹果系统的 NetworkExtension 框架，同时在配置层高度兼容 Clash 与现代代理协议（如 VLESS Reality、Hysteria2、TUIC 等），免去了用户在手机端重新编写分流规则的麻烦。

需要注意的是，Stash 同样只是本地客户端工具，不包含任何节点或网络线路，使用前需先准备服务商订阅。基础知识可参考[翻墙软件和机场有什么区别](/guides/fanqiang-ruanjian-vs-jichang/)。

## 开发者与官方发布渠道

* **开发者：** Stash
* **授权模式：** App Store 商业买断制（无内购广告）
* **官方下载渠道：** `https://apps.apple.com/app/stash-rule-based-proxy/id1596063349`

**防假冒提醒：** 请在海外区 App Store 认准完整应用名称 **Stash - Rule Based Proxy**，核对应用图标与开发者信息，避免误购名称相近的按周扣费仿冒软件。

## 系统与架构要求

| 设备平台 | 系统版本要求 | 说明 |
|---|---|---|
| iPhone / iPad | iOS / iPadOS 15.0 或更高版本 | 原生适配低内存限制下的稳定后台运行 |
| Mac | macOS 12.0+（支持 Apple Silicon 与 Intel） | 提供原生 macOS 桌面端体验（亦支持增强模式/虚拟网卡） |
| Apple TV | tvOS 17.0+ | 支持与 iOS 端联动同步配置使用 |

## 安装与订阅导入要点

1. **获取应用：** 在 App Store 登录海外区（如美区、港区）Apple ID，搜索 `Stash` 完成购买下载。**切勿在系统设置中登录他人共享的 iCloud 账号，仅在 App Store 切换即可。**
2. **准备 Clash 订阅：** 登录你的节点服务商后台，复制 **Clash 格式** 的订阅链接（注意部分机场支持在后台直接点击“一键导入 Stash”）。
3. **导入配置：** 打开 Stash，进入“配置”页面（或点击首页当前配置卡片），选择“从 URL 下载”，粘贴 Clash 订阅链接并保存。
4. **启动连接：** 确认新配置文件处于激活状态后，点击首页顶部的启动开关，按系统提示允许添加 VPN 配置并完成面容 ID / 密码验证即可开始使用。

> **隐私提示：** 请妥善保管你的订阅链接，不要在公开群组或论坛截图分享包含个人 Token 的完整 URL。

## 核心功能与配置管理

### 1. 原生兼容 Clash 策略组与规则

导入服务商的 Clash YAML 订阅后，Stash 会自动还原所有策略组（手动选择、自动测速、故障转移等）和分流规则，支持对单个策略组进行批量测速和快速切换。

### 2. 覆写（Override）与 HTTP 引擎

Stash 提供强大的“覆写”机制（类似桌面端 Clash Verge Rev 的 Merge/Script），支持通过简短的 YAML 片段或脚本在不修改原订阅的前提下，追加自定义分流规则、替换 DNS 服务器或开启特定网站的请求重写与去广告模块。

### 3. 实时连接监控与流量统计

在“工具”或“连接”面板中，可以直观查看当前活跃连接的域名、命中规则、所用节点以及实时上下行流量速率，非常适合排查某个 App 走直连还是走代理。

### 4. DNS 与局域网共享

内置支持 DoH、DoT 等加密 DNS 协议，并在桌面端与移动端均支持开启“允许局域网连接”，方便同一 Wi-Fi 下的游戏机或其他设备通过代理端口接入。

## 备份、迁移与卸载恢复

* **iCloud 自动同步：** 只要同一套个人 Apple ID 登录了 iCloud，Stash 支持将配置文件、覆写规则与基础设置通过 iCloud 在 iPhone、iPad、Mac 之间自动同步。
* **本地导出：** 也可以在“配置”页面中将当前生效的 YAML 配置文件导出保存至“文件（Files）”App。
* **卸载与清理：** 先在 App 内关闭代理连接开关，随后正常卸载应用即可。如需确认系统残留，可前往 iOS“设置 -> 通用 -> VPN 与设备管理”检查并移除对应的 VPN 描述文件；macOS 端若开启过“增强模式（虚拟网卡）”或“系统代理”，卸载前请先在应用内关闭对应开关。

## 适用边界与隐私提醒

* **适用人群：** 苹果全家桶用户，尤其是桌面端已经习惯 Clash 规则体系、希望在 iPhone/iPad 上实现无缝迁移与统一管理的进阶用户。
* **局限性：** 仅支持苹果生态（不支持 Windows、Android、Linux）；价格通常略高于 Shadowrocket，且不适合完全不了解 Clash 规则的纯单节点轻度用户（不过导入机场现成 Clash 订阅即可直接使用）。
* **隐私边界：** Stash 在本地设备运行，不上传用户浏览历史。仅在用户主动开启“HTTPS 解密（MITM）”功能时才会在本地安装自签名根证书用于请求调试，日常常规代理使用请保持该功能关闭。

## 相关教程与延伸阅读

* [Shadowrocket（小火箭）：iOS 另一款主流买断制客户端](/clients/shadowrocket/)
* [Clash Verge Rev：桌面端 Clash 规则客户端](/clients/clash-verge-rev/)
* [FlClash：Android 与桌面端 Clash 客户端](/clients/flclash/)
* [服务商推荐榜](/ranking/) | [套餐价格对比](/pricing/)
