---
title: "Clash Verge Rev 客户端详解：桌面端 Mihomo 图形界面安装与配置指南"
h1: "Clash Verge Rev：Windows、macOS 与 Linux 桌面代理客户端"
description: "全面介绍 Clash Verge Rev 的定位、官方 GitHub 发布渠道、系统架构要求、订阅导入与 TUN 模式要点、配置文件管理、备份迁移及隐私安全注意事项。"
kind: "图形客户端"
platforms:
  - Windows
  - macOS
  - Linux
developer: "Clash Verge Rev 团队"
repo: "https://github.com/clash-verge-rev/clash-verge-rev"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - windows
  - macos
  - linux
  - mihomo
  - clash
published: 2026-12-08
faq:
  - q: "Clash Verge Rev 和原版 Clash Verge 有什么区别？"
    a: "原版 Clash Verge 停更后，Clash Verge Rev 成为社区持续维护的接替分支，内置最新的 Mihomo（原 Clash.Meta）核心并持续修复桌面端兼容性问题。"
  - q: "只安装 Clash Verge Rev 就能直接连接外网吗？"
    a: "不能。它仅是本地代理客户端，需要配合服务商提供的订阅链接或自建节点配置才能转发流量。"
  - q: "为什么开启系统代理后部分软件依然不走代理？"
    a: "部分命令行工具、游戏客户端或 UWP 应用不会读取系统的 HTTP/SOCKS 代理设置，通常需要开启 TUN 虚拟网卡模式接管全局流量。"
  - q: "如何安全备份当前配置并迁移到新电脑？"
    a: "可在软件设置的备份功能中导出配置压缩包，或手动复制用户配置目录下的 profiles 与 config 文件；订阅链接本身建议妥善保存在本地密码管理器中。"
---

**简明答案：** Clash Verge Rev 是目前桌面端（Windows、macOS、Linux）主流的开源图形代理客户端之一，基于 Tauri 框架与 [Mihomo 核心](/clients/mihomo/)构建，适合需要精细分流、TUN 虚拟网卡接管及订阅自动更新的桌面用户。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

Clash Verge Rev 定位为现代化的跨桌面端规则代理客户端。早期桌面端用户多使用 Clash for Windows 或原版 Clash Verge，在相关项目陆续停止维护后，Clash Verge Rev 接过了桌面端图形界面的维护接力棒。它本身不提供任何代理节点或网络线路，而是通过调用内置的 Mihomo 内核，将服务商提供的 YAML 配置文件转化为本地代理服务。

如果你还不清楚客户端、节点服务商与订阅链接之间的关系，可以先阅读[翻墙软件和机场有什么区别](/guides/fanqiang-ruanjian-vs-jichang/)了解基础分工。

## 开发者与官方发布渠道

* **维护团队：** Clash Verge Rev 开源社区团队
* **开源协议：** GPL-3.0
* **官方代码与发布仓库：** `https://github.com/clash-verge-rev/clash-verge-rev`

**安全提醒：** 桌面端代理软件拥有较高的系统权限（如修改系统代理、安装虚拟网卡服务），切勿从搜索引擎广告、网盘分享或未知第三方下载站获取安装包。请务必核对 GitHub Releases 页面中的官方签名与校验信息。

## 系统与架构要求

| 操作系统 | 支持架构与环境要求 | 备注 |
|---|---|---|
| Windows | Windows 10 / 11（x64、ARM64） | 安装包包含 WebView2 依赖检测；便携版可免安装解压运行 |
| macOS | macOS 11+（Apple Silicon M 系列与 Intel x64） | 首次运行如遇系统拦截，需在“隐私与安全性”中确认来源 |
| Linux | 主流发行版（x64、ARM64），提供 `.deb`、`.rpm`、AppImage | 使用 TUN 模式需具备相应的网络权限或配置授权 |

## 安装与订阅导入要点

安装前建议先确认设备系统版本与 CPU 架构（例如 Windows 常规电脑选 x64，Apple Silicon Mac 选 `aarch64` / Apple Silicon 版本）。

1. **获取订阅链接：** 从你所使用的节点服务商后台复制 Clash / Mihomo 格式的订阅地址（如尚未选择服务，可先查看[服务商推荐榜](/ranking/)或[套餐价格对比](/pricing/)）。
2. **导入订阅：** 打开 Clash Verge Rev，进入左侧“订阅（Profiles）”页面，在顶部输入框粘贴订阅链接并点击“导入”。
3. **启用配置文件：** 导入成功后，点击新生成的配置卡片使其处于激活状态。
4. **开启代理：** 返回“设置（Settings）”页面，打开“系统代理（System Proxy）”开关；若需接管命令行或不支持系统代理的应用，可同时安装服务模式并开启“TUN 模式”。

> **隐私提示：** 订阅链接相当于你的流量凭证，请勿在公开论坛、群聊或截图里暴露完整订阅 URL。

## 核心功能与配置管理

### 1. 多内核切换与管理

Clash Verge Rev 内置了 Mihomo 稳定版内核，并在设置中支持切换 Alpha 内核或指定本地内核路径，能够兼容 VLESS（含 Reality）、Trojan、Shadowsocks、Hysteria2、TUIC 等现代代理协议。

### 2. 订阅脚本与规则覆写（Merge / Script）

对于有进阶分流需求的用户，软件提供“全局扩展覆写配置”与“全局扩展脚本”功能。你可以在不破坏服务商原订阅自动更新的前提下，追加自定义规则（如指定某个域名直连或走特定策略组），避免每次更新订阅后手动修改失效。

### 3. 连接监控与本地日志

内置连接（Connections）面板可实时查看当前活跃连接的域名、目标 IP、匹配规则与所用节点，配合日志（Logs）面板，能快速定位特定网站访问异常或分流错误的原因。

## 备份、迁移与卸载恢复

* **配置备份与迁移：** 软件设置页面内置本地备份与 WebDAV 备份选项，可导出包含订阅列表、覆写脚本和基础设置的压缩包；迁移到新设备时直接导入恢复即可。
* **完整卸载与网络恢复：** 在卸载 Clash Verge Rev 前，**务必先关闭“系统代理”和“TUN 模式”**，并卸载已安装的系统服务（Service Mode）。如果直接删除软件而未关闭系统代理，可能导致本机浏览器无法正常上网；遇到此类情况需前往操作系统“网络设置 -> 代理”中手动关闭手动代理服务器开关。

## 适用边界与隐私提醒

* **适用人群：** 需要在 Windows、macOS 或 Linux 上长期稳定运行、习惯使用规则分流与多策略组切换的用户。
* **局限性：** 仅支持桌面操作系统，不适用于 iOS 或 Android 手机端；若希望移动端与桌面端保持一致的操作逻辑，可配合 [FlClash](/clients/flclash/) 或 [Hiddify](/clients/hiddify/) 使用。
* **隐私边界：** 客户端本身在本地运行，不收集用户浏览记录；但所有代理流量的解析与转发都会经过你所配置的节点服务器，请自行评估服务商的隐私政策与可信度。

## 相关教程与延伸阅读

* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
* [Mihomo 核心程序介绍与协议支持说明](/clients/mihomo/)
* [FlClash 跨平台客户端指南](/clients/flclash/)
* [服务商推荐榜](/ranking/) | [套餐价格对比](/pricing/)
