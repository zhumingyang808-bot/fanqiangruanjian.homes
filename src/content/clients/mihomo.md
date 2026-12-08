---
title: "Mihomo 核心程序详解：原 Clash.Meta 内核架构、协议兼容与生态客户端"
h1: "Mihomo（原 Clash.Meta）：开源规则代理核心程序"
description: "介绍 Mihomo（原 Clash.Meta）核心程序的背景、MetaCubeX 官方渠道、支持的代理协议与 YAML 配置生态、常见搭配客户端及安全提示。"
kind: "核心程序"
platforms:
  - Windows
  - macOS
  - Android
  - Linux
developer: "MetaCubeX"
repo: "https://github.com/MetaCubeX/mihomo"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - mihomo
  - clash
  - 核心程序
  - windows
  - macos
  - android
  - linux
published: 2026-12-08
faq:
  - q: "Mihomo 和以前的 Clash / Clash.Meta 是什么关系？"
    a: "原版 Clash 内核停止维护后，社区分支 Clash.Meta 更名为 Mihomo 并继续由 MetaCubeX 团队积极开发，是目前 Clash 生态事实上的主流核心。"
  - q: "普通用户需要单独下载 Mihomo 核心吗？"
    a: "大多数桌面和手机用户不需要单独下载。Clash Verge Rev、FlClash 等主流图形客户端已经内置了 Mihomo 核心。"
  - q: "Mihomo 支持 VLESS Reality 和 Hysteria2 吗？"
    a: "支持。相比早期原版 Clash 内核，Mihomo 补齐了对 VLESS（含 Reality）、Hysteria、Hysteria2、TUIC、WireGuard 等现代协议的支持。"
  - q: "Mihomo 核心可以在软路由（OpenWrt）上运行吗？"
    a: "可以。OpenWrt 上的 OpenClash、ShellCrash 等插件均支持选择或升级至 Mihomo 内核。"
---

**简明答案：** Mihomo（原名 Clash.Meta）是由 MetaCubeX 团队维护的开源规则代理核心程序，也是目前 Clash 生态（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)）的底层驱动引擎。它既支持命令行独立运行，也广泛嵌入在各类桌面、移动端图形客户端与软路由插件中。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

2023 年底原版 Clash 核心归档停更后，基于其架构进行大量功能扩展的社区分支 Clash.Meta 正式更名为 **Mihomo**。它在保留传统 Clash YAML 配置文件格式与策略组语法的基础上，持续引入现代网络协议、增强分流规则引擎（RULE-SET / MRS 二进制规则集）与更完善的 DNS 处理能力。

对于普通用户而言，Mihomo 是“幕后引擎”——你日常在客户端里切换节点、测速、按地区自动选择线路，背后都是 Mihomo 核心在执行解析与流量转发。

## 开发者与官方发布渠道

* **维护组织：** MetaCubeX
* **开源协议：** GPL-3.0
* **官方代码与发布仓库：** `https://github.com/MetaCubeX/mihomo`

**安全提醒：** 在 GitHub 下载预编译核心文件时，务必认准 `MetaCubeX/mihomo` 官方仓库。如果使用第三方图形客户端，建议通过客户端内置的“更新内核”功能或官方仓库发布页核对 SHA256 校验和。

## 系统与架构要求

| 适用环境 | 二进制与运行方式 | 说明 |
|---|---|---|
| Windows | `mihomo-windows-amd64` / `arm64` | 通常由 Clash Verge Rev、FlClash 等图形端调用 |
| macOS | `mihomo-darwin-amd64` / `arm64` | 原生支持 Apple Silicon 与 Intel 架构 |
| Linux / 软路由 | `amd64`、`arm64`、`armv7`、`mips` 等 | 广泛用于 Linux 桌面及 OpenWrt 路由器插件（如 OpenClash） |
| Android | 核心库嵌入图形客户端 | 由 FlClash、ClashMetaForAndroid 等应用封装调用 |

## 安装与配置要点

### 1. 搭配图形客户端（推荐普通用户）

绝大多数用户无需直接操作 Mihomo 命令行，只需安装集成该核心的图形软件即可：
* **桌面端：** [Clash Verge Rev](/clients/clash-verge-rev/)
* **跨平台（含安卓）：** [FlClash](/clients/flclash/)
* **苹果生态兼容：** [Stash](/clients/stash/)（独立开发，兼容 Clash YAML 规则生态）

### 2. 独立命令行运行（适合 Linux / 服务器 / 进阶用户）

1. 从官方 Releases 下载对应系统架构的压缩包并解压得到可执行文件；
2. 准备名为 `config.yaml` 的配置文件（可由服务商订阅转换或自行编写）；
3. 通过 `./mihomo -d . -f config.yaml` 指定配置目录与文件启动核心；
4. 如需可视化管理面板，可在配置中启用 `external-controller` 并配合本地或自托管的 Metacubexd / Yacd 面板使用。

> **隐私提示：** 如果开启了 `external-controller`（RESTful API 管理端口），请务必设置 `secret` 密钥并仅监听本地 `127.0.0.1`，切勿将无密码的控制端口暴露在公网或局域网中。

## 核心功能与配置管理

### 1. 现代协议全兼容

Mihomo 在原版 Clash 支持 Shadowsocks、VMess、Trojan 的基础上，完整支持 VLESS（含 XTLS-Vision 与 Reality）、Hysteria / Hysteria2、TUIC v5、WireGuard 与 Snell 等协议，基本覆盖当前主流机场与自建节点的全部协议需求。

### 2. MRS 二进制规则集与 Geo 数据库

为提升规则加载速度并减少内存占用，Mihomo 引入了 `.mrs`（Mihomo Rule Set）格式替代庞大的纯文本规则列表，同时也支持常规的 `geosite`、`geoip` 与在线 `rule-providers` 规则集。

### 3. 智能策略组与 Sniffer 域名嗅探

* **策略组（Proxy Groups）：** 支持手动选择（`select`）、自动测速（`url-test`）、故障转移（`fallback`）与负载均衡（`load-balance`），满足多节点环境下的高可用切换。
* **域名嗅探（Sniffer）：** 在 TUN 模式或透明代理场景下，即使应用直接通过 IP 发起连接，Sniffer 也能通过解析 TLS SNI 或 HTTP Host 还原出真实域名，从而让域名分流规则准确生效。

## 备份、迁移与卸载恢复

* **独立核心迁移：** 备份整个配置工作目录（包含 `config.yaml`、Geo 数据库及规则缓存文件 `cache.db`），在新设备放置同路径启动即可。
* **卸载与网络恢复：** 独立运行的命令行核心默认不会修改系统代理设置；若在运行期间开启了 TUN 模式，退出核心进程后虚拟网卡会自动销毁。若搭配 Linux 透明代理脚本运行，卸载前需清理对应的 `iptables` / `nftables` 与路由表规则。

## 适用边界与隐私提醒

* **适用人群：** 熟悉 Clash YAML 生态的开发者、Linux 用户、软路由玩家，以及所有使用 Clash 系图形客户端的用户（作为底层核心）。
* **局限性：** 纯核心程序没有图形界面，且不支持直接解析纯 Base64 节点列表订阅（需通过服务商提供的 Clash 专属订阅或订阅转换服务生成 YAML）。
* **隐私边界：** 核心本地运行且代码完全开源。使用外部控制面板（如网页端 Dashboard）时，浏览器仅通过本地 API 与本机 Mihomo 通信，但请确保不要在不信任的公共设备上保存面板连接地址与密钥。

## 相关教程与延伸阅读

* [Clash Verge Rev：基于 Mihomo 的桌面图形客户端](/clients/clash-verge-rev/)
* [FlClash：基于 Mihomo 的跨平台客户端](/clients/flclash/)
* [sing-box 核心程序介绍](/clients/sing-box/)
* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
