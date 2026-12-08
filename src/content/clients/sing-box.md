---
title: "sing-box 核心程序详解：通用代理平台架构、协议支持与多端生态"
h1: "sing-box：新一代高性能通用代理核心平台"
description: "深入解析 sing-box 核心程序的定位、SagerNet 官方渠道、多平台运行方式、JSON 配置与规则集管理、客户端生态及安全隐私注意事项。"
kind: "核心程序"
platforms:
  - Windows
  - macOS
  - Android
  - iOS
  - Linux
developer: "SagerNet"
repo: "https://github.com/SagerNet/sing-box"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - sing-box
  - 核心程序
  - windows
  - macos
  - android
  - ios
  - linux
published: 2026-12-08
faq:
  - q: "sing-box 适合纯新手直接下载使用吗？"
    a: "命令行核心本身需要编写 JSON 配置文件，更适合进阶用户或服务端部署；普通用户通常通过内置 sing-box 的图形客户端（如 Hiddify、v2rayN、官方 SFI/SFA）来使用。"
  - q: "sing-box 和 Mihomo（Clash.Meta）有什么区别？"
    a: "两者都是现代化的开源代理核心。sing-box 原生采用 JSON 配置与二进制规则集（SRS），性能开销低且官方直接维护全平台图形壳；Mihomo 则延续了 Clash 的 YAML 配置生态。"
  - q: "官方图形客户端 SFI 和 SFA 分别是什么？"
    a: "SFI（sing-box for Apple platforms）是苹果端官方图形应用，SFA（sing-box for Android）是安卓端官方图形应用，均直接由 SagerNet 团队维护。"
  - q: "为什么旧教程里的 GeoIP / GeoSite 在新版 sing-box 中提示弃用？"
    a: "sing-box 新版已全面转向更轻量的 `.srs` 二进制规则集（Rule Set）格式，以大幅降低移动端内存占用并加快路由匹配速度。"
---

**简明答案：** sing-box 是由 SagerNet 开发的开源通用代理核心平台（支持全平台），采用统一、轻量的模块化架构，原生兼容 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 等几乎所有主流现代协议。普通用户一般通过 [Hiddify](/clients/hiddify/)、[v2rayN](/clients/v2rayn/) 或官方图形应用 SFI/SFA 间接使用它，而进阶用户与运维人员可直接通过命令行或配置文件驱动。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

在代理核心发展史中，早期用户往往需要在不同核心之间来回切换（例如用 Xray 跑 VLESS、用单独的客户端跑 Hysteria）。sing-box 的出现旨在用一个统一、高性能、内存占用可控的核心替代碎片化的多内核方案。

sing-box 既可以作为**客户端核心**运行在个人电脑、手机或软路由（如 OpenWrt）上，也可以作为**服务端程序**部署在云服务器上。它对移动端内存限制（如 iOS NetworkExtension 仅有的几十 MB 内存上限）做了深度优化，这也是近年来众多跨平台客户端选择将其作为底层引擎的重要原因。

## 开发者与官方发布渠道

* **开发组织：** SagerNet
* **开源协议：** GPL-3.0
* **官方代码与文档仓库：** `https://github.com/SagerNet/sing-box`
* **官方客户端发布：** iOS / macOS 端可在 App Store 搜索 `sing-box`（官方名 sing-box VT），Android 端可在 GitHub Releases 或 Google Play 获取 SFA 安装包。

**安全提醒：** 由于 sing-box 是底层核心程序，网络上存在大量第三方基于 sing-box 二次打包的脚本或客户端。下载二进制文件时请核对官方 GitHub Releases 发布的校验值（Checksum），切勿执行来历不明的一键安装脚本。

## 系统与架构要求

| 平台 | 运行形态 | 架构支持 |
|---|---|---|
| Linux | 命令行核心 / systemd 服务 / 软路由 | `amd64`、`arm64`、`armv7` 等主流架构 |
| Windows | 命令行核心 / 配合图形壳（如 v2rayN） | `amd64`、`arm64` |
| macOS | 官方 App Store 图形版（SFI）或命令行 | Apple Silicon 与 Intel |
| Android | 官方 SFA 图形应用或第三方壳 | `arm64-v8a`、`armeabi-v7a` |
| iOS | 官方 SFI 图形应用（App Store） | iOS 15.0+（iPhone / iPad） |

## 安装与配置导入要点

### 1. 普通用户的推荐用法

如果你不想手动编写 JSON 配置，最稳妥的方式是使用集成了 sing-box 的图形客户端：
* **多平台一站式：** 使用 [Hiddify](/clients/hiddify/)，支持直接导入通用订阅或 sing-box 订阅；
* **桌面端偏好：** 使用 [v2rayN](/clients/v2rayn/) 并在内核设置中启用 sing-box；
* **苹果/安卓官方应用：** 安装官方 SFI / SFA 后，直接导入服务商提供的 sing-box 专属订阅链接（`sing-box://` 或远程 JSON 配置 URL）。

### 2. 命令行核心运行要点

对于 Linux 桌面或服务端环境，解压官方归档包后得到 `sing-box` 可执行文件，常见流程为：
1. 准备合规的 `config.json` 配置文件；
2. 使用 `sing-box check -c config.json` 校验语法与字段兼容性；
3. 使用 `sing-box run -c config.json` 启动核心进程。

> **隐私提示：** 无论是 JSON 配置文件还是远程配置 URL，都包含节点密码、UUID 等鉴权凭据，切勿将完整配置文件上传至公开代码仓库或网盘。

## 核心功能与配置管理

### 1. 全协议栈统一支持

sing-box 原生支持入站（Inbounds）与出站（Outbounds）的自由组合，覆盖 HTTP、SOCKS5、TUN、Shadowsocks、VMess、VLESS（含 Reality）、Trojan、Hysteria / Hysteria2、TUIC、WireGuard、SSH 等协议，无需再外挂其他核心插件。

### 2. 二进制规则集（Rule Set / `.srs`）

为了解决传统大型地理数据库占用过多内存的问题，sing-box 引入了编译后的 `.srs` 二进制规则集，支持本地加载与远程定时更新（配合 ETag 缓存），使手机端和低内存路由器也能稳定运行大规模分流规则。

### 3. 原生 TUN 与 FakeIP / DNS 分流

核心原生集成高效率的 TUN 虚拟网卡实现（支持 gVisor 与 system 栈），并具备完善的 DNS 路由与 FakeIP 机制，可有效隔离国内外域名解析请求，减少 DNS 泄露风险。

## 备份、迁移与卸载恢复

* **命令行版迁移：** 只需备份 `config.json` 及本地引用的规则集缓存目录，在新环境安装同版本或兼容版本的 `sing-box` 二进制文件即可恢复。
* **图形壳版迁移：** 若使用 SFI/SFA，可通过应用内的 Profiles 导出或 iCloud（苹果端）同步配置。
* **卸载与清理：** 停止后台 systemd 服务或退出图形应用并关闭 VPN/TUN 开关后，删除程序文件与配置文件即可；Linux 下若曾配置透明代理（如 nftables/iptables 规则），需同步清理防火墙规则。

## 适用边界与隐私提醒

* **适用人群：** 追求极低资源占用、使用 Hysteria2/TUIC/Reality 等现代协议的进阶用户、软路由玩家以及基于其构建图形界面的开发者。
* **局限性：** 命令行配置门槛较高，且不同大版本之间（如 1.8 到 1.10+）偶尔会废弃旧字段（如旧版 GeoIP/GeoSite 配置语法），直接复制网上的过时配置容易报错。
* **隐私边界：** 核心本身完全开源透明，不内置任何数据统计或遥测回传；但配置了远程规则集或远程订阅时，客户端会定期向对应 URL 发起更新请求。

## 相关教程与延伸阅读

* [Hiddify：基于 sing-box 核心的跨平台图形客户端](/clients/hiddify/)
* [v2rayN：支持 sing-box 内核的桌面客户端](/clients/v2rayn/)
* [Mihomo：Clash.Meta 核心程序介绍](/clients/mihomo/)
* [服务商推荐榜](/ranking/)
