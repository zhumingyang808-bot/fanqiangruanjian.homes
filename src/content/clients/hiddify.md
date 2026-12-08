---
title: "Hiddify 客户端指南：基于 sing-box 的全平台开源代理软件"
h1: "Hiddify：覆盖五大系统的跨平台代理客户端"
description: "介绍 Hiddify 跨平台客户端的定位、GitHub 与商店官方渠道、Windows/macOS/Android/iOS/Linux 支持情况、订阅导入要点及配置管理。"
kind: "跨平台客户端"
platforms:
  - Windows
  - macOS
  - Android
  - iOS
  - Linux
developer: "Hiddify"
repo: "https://github.com/hiddify/hiddify-app"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - hiddify
  - sing-box
  - 跨平台
  - windows
  - macos
  - android
  - ios
  - linux
published: 2026-12-08
faq:
  - q: "Hiddify 支持哪些格式的订阅链接？"
    a: "Hiddify 兼容度较高，支持导入 sing-box 订阅、通用 Base64/V2Ray 订阅以及常见的 Clash YAML 订阅，会自动转换为底层 sing-box 配置运行。"
  - q: "为什么在 Windows 上运行 Hiddify 开启 VPN（TUN）模式需要管理员权限？"
    a: "TUN 模式需要在操作系统层面创建虚拟网卡并修改路由表，这属于受限系统操作，因此在 Windows 上必须以管理员身份运行软件。"
  - q: "iOS 端可以从国区 App Store 下载 Hiddify 吗？"
    a: "不能。和中国大陆区未上架同类代理软件一样，iOS 用户需要切换至美区或其他海外区 App Store 搜索安装 Hiddify。"
  - q: "如何确认 Hiddify 的分流模式是否已经按地区生效？"
    a: "可在软件“配置选项（Config Options）”中查看“Region（地区）”设置，选择 China 后会自动启用绕过中国大陆 IP 与域名的分流规则。"
---

**简明答案：** Hiddify（原 Hiddify Next）是一款基于 Flutter 界面与 [sing-box 核心](/clients/sing-box/)打造的开源跨平台代理客户端，一套交互逻辑覆盖 Windows、macOS、Linux、Android 与 iOS 五大平台，对多种订阅格式兼容良好，适合希望在不同设备上保持统一操作体验的新手与多端用户。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

对于同时拥有电脑、安卓手机或 iPhone 的用户而言，以往往往需要在不同设备上分别学习 v2rayN、Clash Verge Rev、v2rayNG 等不同界面的软件。Hiddify 的核心目标正是消除这种跨端割裂感——它以 sing-box 作为全平台统一的底层代理引擎，上层采用简洁的极简主义图形界面，将“导入订阅、选择地区分流、一键连接”压缩到几步操作之内。

Hiddify 客户端本身同样不自带任何节点或流量服务，需配合自建节点或服务商订阅使用。新手可先了解[翻墙软件和机场有什么区别](/guides/fanqiang-ruanjian-vs-jichang/)。

## 开发者与官方发布渠道

* **开发团队：** Hiddify 开源团队
* **开源协议：** GPL-3.0
* **官方代码与发布仓库：** `https://github.com/hiddify/hiddify-app`
* **应用商店渠道：**
  * iOS / macOS：海外区 App Store 搜索 `Hiddify`
  * Android：Google Play 商店或 GitHub Releases 下载 APK

**安全提醒：** 请勿通过第三方镜像站或陌生网盘下载“绿色破解版”或修改版安装包。所有桌面端及安卓端安装包均应在 `hiddify/hiddify-app` 的 GitHub Releases 页面获取，苹果端请通过正规海外 Apple ID 在 App Store 下载。

## 系统与架构要求

| 操作系统 | 安装包形态与架构支持 | 注意事项 |
|---|---|---|
| Windows | Windows 10 / 11（x64）提供安装版与便携版 | 启用 VPN（TUN）模式时需右键“以管理员身份运行” |
| macOS | macOS 11+（Universal 通用包，支持 Apple Silicon 与 Intel） | 可通过 `.dmg` 或 App Store 安装 |
| Linux | x64 / ARM64，提供 AppImage 与 `.deb` | AppImage 需赋予可执行权限并安装 FUSE 支持 |
| Android | Android 5.0+（`arm64-v8a`、`armeabi-v7a`、`universal`） | 需授予 VPN 连接权限与后台省电白名单 |
| iOS | iOS 15.0+（iPhone / iPad） | 需使用非中国大陆区 Apple ID 下载 |

## 安装与订阅导入要点

1. **安装软件：** 根据设备系统从官方渠道下载并安装 Hiddify。
2. **预设地区分流：** 首次打开软件进入引导或“设置 -> 配置选项（Config Options）”，将 **地区（Region）** 设置为 `China`（或你所在地区的对应预设），这一步决定了是否自动绕过国内直连流量。
3. **导入订阅：** 点击主界面右上角或中间的 `+ New Profile`（添加配置），选择“从剪贴板导入”或“手动输入”，粘贴服务商提供的订阅链接（支持通用订阅、sing-box 订阅或 Clash 订阅）。
4. **连接与节点切换：** 导入成功后点击主界面中央的圆形连接按钮。连接建立后，可在“代理（Proxies）”标签页中查看当前延迟测试结果并切换不同地区节点。

> **隐私提示：** 订阅链接是个人流量账单凭证，不要在社区求助帖中直接贴出完整订阅地址。

## 核心功能与配置管理

### 1. 多格式订阅自动兼容

依托底层 sing-box 的解析与转换能力，Hiddify 对服务商下发的订阅格式限制较少，无论是 Base64 通用订阅、sing-box JSON 订阅还是常规 Clash YAML 订阅，都能自动解析出节点列表并套用本地分流规则。

### 2. 多种代理模式切换

在设置中支持切换以下运行模式：
* **系统代理（System Proxy）：** 仅在桌面端修改系统 HTTP/SOCKS 代理，适合浏览器和常规办公软件，无需管理员权限；
* **VPN（TUN）模式：** 创建虚拟网卡接管设备全部流量，适合命令行、游戏或移动端全局接管；
* **仅代理（Proxy Only）：** 仅在本地开启代理端口而不修改系统设置，适合配合浏览器插件（如 SwitchyOmega）按需分流。

### 3. 丰富的协议与传输参数支持

得益于 sing-box 内核，Hiddify 原生支持 VLESS Reality、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 等协议，并在配置选项中提供碎片（TLS Fragment）、Mux 多路复用等抗干扰参数微调。

## 备份、迁移与卸载恢复

* **跨设备配置导出：** 在配置文件（Profiles）卡片菜单中，可导出配置文件或分享链接（**仅限个人设备间安全传输**），也可直接在新设备上重新导入原始订阅链接并统一设置 Region 选项。
* **卸载与恢复：** 卸载桌面端前，请先点击主界面断开连接，并确认“系统代理”模式已关闭。若直接卸载导致浏览器无法访问网页，前往系统网络代理设置中关闭手动代理即可恢复。

## 适用边界与隐私提醒

* **适用人群：** 需要在 Windows、macOS、Android、iOS 多台设备上使用同一款软件、不愿折腾复杂策略组语法的新手与多端用户。
* **局限性：** 由于主打极简与自动化，它对 Clash YAML 中的复杂自定义策略组图标、JavaScript 覆写脚本等高级玩法支持不如 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/) 灵活；此外在部分低配置设备上，Flutter 界面的内存占用会略高于纯原生客户端（如 Android 端的 [v2rayNG](/clients/v2rayng/)）。
* **隐私边界：** 客户端代码完全开源，不在本地以外收集用户访问记录。所有流量转发安全取决于你所连接的节点服务器，选择服务商时可参考[套餐价格对比](/pricing/)与[服务商推荐榜](/ranking/)中的基础信息。

## 相关教程与延伸阅读

* [sing-box 核心程序与通用代理平台介绍](/clients/sing-box/)
* [FlClash：基于 Mihomo 的多平台客户端](/clients/flclash/)
* [v2rayNG：轻量级 Android 客户端指南](/clients/v2rayng/)
* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
