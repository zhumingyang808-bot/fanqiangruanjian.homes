---
title: "FlClash 客户端指南：基于 Mihomo 核心的跨平台 Clash 图形软件"
h1: "FlClash：支持桌面与 Android 的现代化 Clash 客户端"
description: "详解 FlClash 的软件定位、chen08209 官方 GitHub 仓库、多平台安装包选择、Clash 订阅导入、覆写与备份恢复及隐私安全提示。"
kind: "跨平台客户端"
platforms:
  - Windows
  - macOS
  - Android
  - Linux
developer: "chen08209"
repo: "https://github.com/chen08209/FlClash"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - flclash
  - mihomo
  - clash
  - windows
  - macos
  - android
  - linux
published: 2026-12-08
faq:
  - q: "FlClash 和 Clash Verge Rev 有什么不同？"
    a: "两者都基于 Mihomo 核心，但 Clash Verge Rev 基于 Tauri 仅支持桌面端（Windows/macOS/Linux），而 FlClash 基于 Flutter 开发，除桌面端外还原生支持 Android 手机端。"
  - q: "FlClash 支持 iOS（iPhone/iPad）吗？"
    a: "目前 FlClash 官方主要面向 Windows、macOS、Linux 和 Android 平台，暂未提供 iOS App Store 版本。苹果手机用户可了解 Shadowrocket 或 Stash。"
  - q: "导入订阅后，手机端和电脑端的规则策略组是一样的吗？"
    a: "是的。因为底层同样调用 Mihomo 核心解析 Clash YAML 配置文件，只要导入同一份订阅，桌面端和 Android 端的策略组与分流行为完全一致。"
  - q: "Android 端开启 FlClash 后耗电明显吗？"
    a: "FlClash 使用 Flutter 界面加 Mihomo 核心，日常后台连接通常需在系统电池设置中设为无限制以防断连；若手机硬件较老旧追求极致省电，也可对比使用 v2rayNG。"
---

**简明答案：** FlClash 是由开发者 chen08209 基于 Flutter 与 [Mihomo 核心](/clients/mihomo/)开发的开源多平台代理客户端，同时支持 Windows、macOS、Linux 与 Android。它保留了完整且原汁原味的 Clash 策略组与规则生态，非常适合需要在桌面电脑与安卓手机之间保持一致 Clash 操作体验的用户。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

在 Clash 生态中，桌面端有 [Clash Verge Rev](/clients/clash-verge-rev/)，但很多用户同时使用 Windows/Mac 电脑和 Android 手机，希望手机端也能拥有现代化的 Material Design 界面、稳定的 Mihomo 内核支持以及 WebDAV 同步能力。FlClash 正是在这一需求下诞生的跨平台客户端。

它采用类似系统原生卡片的响应式布局（在电脑大屏上呈现双栏/侧边栏导航，在手机小屏上自适应为底部导航），并内嵌最新的 Mihomo 核心，能够无缝接管服务商提供的 Clash YAML 订阅配置。

## 开发者与官方发布渠道

* **开发者：** chen08209
* **开源协议：** GPL-3.0
* **官方代码与发布仓库：** `https://github.com/chen08209/FlClash`

**安全提醒：** 请仅从 `github.com/chen08209/FlClash/releases` 下载对应平台的官方安装包。切勿下载第三方二次封装或带有“内置免费节点”宣传的非官方安装包，以免遭遇恶意代码或隐私窃取。

## 系统与架构要求

| 操作系统 | 安装包类型与架构 | 备注 |
|---|---|---|
| Windows | Windows 10 / 11（`amd64` / `arm64`），提供 `.exe` 安装包与便携压缩包 | 开启 TUN 虚拟网卡模式需管理员权限 |
| macOS | macOS 11+（Apple Silicon `arm64` 与 Intel `amd64` `.dmg`） | 首次运行需在系统设置中确认允许来自开发者的应用 |
| Linux | `amd64` / `arm64`，提供 `.deb`、`.rpm` 与 AppImage | 需桌面图形环境支持 |
| Android | Android 6.0+（`arm64-v8a`、`armeabi-v7a`、`universal` APK） | 需授予 VPN 权限与后台省电白名单 |

## 安装与订阅导入要点

1. **下载安装：** 根据当前设备选择对应的安装包。例如主流安卓手机选 `arm64-v8a` APK，Windows 常规电脑选 `windows-amd64-setup.exe`。
2. **获取 Clash 订阅：** 登录节点服务商后台，复制 **Clash / Mihomo 格式** 的订阅链接（如尚未选购服务，可查看[服务商推荐榜](/ranking/)）。
3. **导入配置：** 打开 FlClash，进入“配置（Profiles）”页面，点击右下角 `+` 号，选择“URL 导入”并粘贴订阅地址，等待拉取与解析完成。
4. **开启代理：** 在配置页面选中刚导入的配置文件，返回仪表盘（Dashboard）开启开关即可。桌面端可在设置中按需选择“系统代理”或“TUN 模式”；Android 端开启后会自动申请系统 VPN 授权。

> **隐私提示：** 订阅链接与同步配置中的 WebDAV 密码均属于敏感凭据，切勿在公开截图或故障求助帖中展示。

## 核心功能与配置管理

### 1. 完整的 Clash 策略组与测速

在“代理（Proxies）”页面中，FlClash 完整呈现服务商配置中的所有策略组（如自动选择、流媒体分组、地区分组），支持单节点或整组批量延迟测试，并可在“工具 -> 接入点/连接”中实时查看当前每条流量的命中规则。

### 2. WebDAV 跨设备同步

FlClash 内置 WebDAV 同步功能，用户只需在坚果云或自建 WebDAV 服务中配置好账号，即可将订阅列表、软件偏好设置与自定义规则在 Windows、Mac 与 Android 手机之间一键同步，无需每换一台设备就重新复制一遍订阅链接。

### 3. 规则覆写与分应用代理

* **覆写功能：** 支持对远程订阅进行部分字段覆写或脚本调整，避免订阅更新后自定义规则丢失；
* **分应用代理（Android）：** 安卓端支持勾选允许或绕过代理的应用程序，避免国内支付、银行或本地服务走代理通道。

## 备份、迁移与卸载恢复

* **备份与迁移：** 推荐使用内置的 **WebDAV 备份/恢复** 功能，也可在“备份与恢复”设置中导出本地压缩包，在新设备导入即可还原全部配置。
* **完整卸载与网络清理：** 在桌面端卸载 FlClash 前，务必先在仪表盘关闭运行开关，确保“系统代理”和“TUN 模式”均已退出；Android 端直接断开连接后卸载应用即可，系统会自动清理 VPN 配置。

## 适用边界与隐私提醒

* **适用人群：** 同时使用桌面电脑（Windows/macOS/Linux）和 Android 手机、且习惯使用 Clash 策略组与 YAML 规则分流的用户。
* **局限性：** 暂不支持 iOS（iPhone/iPad）平台，苹果手机用户需搭配 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/) 使用。
* **隐私边界：** 软件本体开源无广告与无遥测；开启 WebDAV 同步时，配置文件会加密或明文上传至你自行指定的网盘服务商，请确保使用强密码并选择可信的 WebDAV 存储。

## 相关教程与延伸阅读

* [Mihomo 核心程序介绍与协议支持](/clients/mihomo/)
* [Clash Verge Rev：桌面端专属 Mihomo 客户端](/clients/clash-verge-rev/)
* [Stash：苹果生态 Clash 规则兼容客户端](/clients/stash/)
* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
