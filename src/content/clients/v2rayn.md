---
title: "v2rayN 客户端指南：Windows 与跨平台多内核代理配置教程"
h1: "v2rayN：支持 Xray 与 sing-box 多内核的桌面代理客户端"
description: "详解 v2rayN 的软件定位、2dust 官方 GitHub 发布渠道、7.x 跨平台架构、多内核切换机制、订阅导入及安全卸载恢复方法。"
kind: "图形客户端"
platforms:
  - Windows
  - Linux
  - macOS
developer: "2dust"
repo: "https://github.com/2dust/v2rayN"
license: "GPL-3.0"
status: "持续维护"
checked: "2026-12-08"
tags:
  - windows
  - linux
  - macos
  - xray
  - sing-box
published: 2026-12-08
faq:
  - q: "v2rayN 只能配合 V2Ray 协议使用吗？"
    a: "不是。虽然名称带有 v2ray，但现代版本的 v2rayN 同时支持 Xray-core、sing-box 与 Mihomo 等多个核心，兼容 VLESS、VMess、Trojan、Shadowsocks、Hysteria2 等协议。"
  - q: "下载压缩包时看到 SelfContained 和普通版有什么区别？"
    a: "SelfContained（自包含版）已打包 .NET 运行时，解压即可运行但体积较大；普通版体积较小，但需要系统预先安装对应版本的 .NET Desktop Runtime。"
  - q: "v2rayN 支持 macOS 和 Linux 吗？"
    a: "从 v2rayN 7.x 版本开始，项目基于 Avalonia 重构了界面，已提供 Windows、Linux 与 macOS 的跨平台安装包。"
  - q: "为什么开启 TUN 模式时提示权限不足？"
    a: "TUN 模式需要创建虚拟网卡，在 Windows 上通常需要“以管理员身份运行”v2rayN，在 Linux/macOS 上也需要授予相应的管理员权限。"
---

**简明答案：** v2rayN 是由开发者 2dust 维护的开源桌面代理客户端，长期作为 Windows 端使用最广泛的工具之一，并在 7.x 版本起扩展支持 Linux 与 macOS。它支持在 Xray-core、sing-box 等多个底层核心间灵活切换，适合需要多协议兼容与轻量列表式管理的用户。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

v2rayN 最初是为 Windows 平台打造的 V2Ray 图形前端，随着代理协议生态的演进，它逐步演化为一个**多核心调度壳**。用户无需手动编写复杂的 JSON 配置文件，只需在图形界面中导入节点或订阅，v2rayN 就会自动生成对应核心（如 Xray-core 或 [sing-box](/clients/sing-box/)）所需的配置并拉起后台进程。

与 Clash 系软件以“规则策略组”为主的交互不同，v2rayN 更偏向直观的“服务器列表 + 路由规则集”模式，对于自建单节点用户或习惯手动指定单个节点的场景尤为顺手。

## 开发者与官方发布渠道

* **开发者：** 2dust
* **开源协议：** GPL-3.0
* **官方代码与发布仓库：** `https://github.com/2dust/v2rayN`

**安全提醒：** 请务必从 GitHub 官方 Releases 页面下载。历史上曾出现过假冒的“v2rayN 官网”在压缩包内捆绑恶意程序或篡改浏览器主页的情况。下载后建议核对压缩包内的核心文件来源，避免使用来源不明的“魔改整合版”。

## 系统与架构要求

| 操作系统 | 架构与运行环境要求 | 备注 |
|---|---|---|
| Windows | Windows 10 / 11（x64、ARM64） | 需 .NET 8.0 Desktop Runtime，或直接下载官方标注 `SelfContained` 的完整包 |
| Linux | 主流桌面发行版（x64、ARM64） | 7.x 版本提供 `.deb` 与压缩包，需具备图形桌面环境 |
| macOS | macOS 12+（Apple Silicon 与 Intel） | 7.x 版本提供 `.dmg` 安装包，运行前需确认核心执行权限 |

## 安装与订阅导入要点

1. **选择合适安装包：** 前往官方 Releases，Windows 新手推荐直接下载 `v2rayN-windows-64-SelfContained.zip`（已内置运行环境与常用核心，无需额外配置 .NET）。
2. **解压目录规范：** 将压缩包解压到非系统保护目录（例如 `D:\Tools\v2rayN`），**不要直接在压缩包内双击运行，也不要放在桌面或 `C:\Program Files` 等受权限限制的路径**，否则可能导致无法写入配置文件。
3. **添加订阅：** 打开软件后点击顶部菜单“订阅分组 -> 订阅分组设置 -> 添加”，填入备注与服务商提供的订阅地址，点击确定后执行“订阅分组 -> 更新全部订阅（不通过代理）”。
4. **连接与系统代理：** 在主列表选中需要使用的节点，按回车键或右键“设为活动服务器”，随后在底部状态栏或右键托盘图标将“系统代理”切换为“自动配置系统代理”。

> **隐私提示：** 订阅链接与节点配置均存储在软件目录的 `guiConfigs` 文件夹中，分享排查截图或打包文件夹给他人前请先清理敏感信息。

## 核心功能与配置管理

### 1. 多核心自动匹配与切换

v2rayN 允许用户为不同协议类型指定不同的底层核心，常见组合包括：
* **VLESS / VMess / Trojan：** 默认交由 Xray-core 处理；
* **Hysteria2 / TUIC / WireGuard：** 可自动或手动指定由 [sing-box](/clients/sing-box/) 核心接管。

此外，在“检查更新”菜单中可以直接在线更新各底层核心及 GeoIP / GeoSite 路由数据库。

### 2. 路由模式与自定义规则

在“设置 -> 路由设置”中，v2rayN 提供全局（Global）、绕过大陆（Bypass Mainland）等预设规则集，支持导入自定义规则列表（如特定域名强制直连或强制代理），也能配合 DNS 设置防止本地 DNS 污染。

### 3. TUN 模式接管全局流量

主界面底部提供 `Enable Tun` 开关。开启后客户端会建立虚拟网卡，使不支持系统代理的终端工具、游戏或桌面软件也能通过代理访问网络。Windows 下使用 TUN 模式建议提前右键“以管理员身份运行”v2rayN。

## 备份、迁移与卸载恢复

* **绿色备份与迁移：** v2rayN 采用便携式目录结构，配置数据基本保存在安装目录下的 `guiConfigs` 文件夹中。需要迁移到新电脑时，只需关闭软件后将整个文件夹打包复制过去即可（建议提前检查绝对路径相关设置）。
* **卸载与网络清理：** 直接退出软件并删除文件夹即可完成卸载。退出前请确认系统代理已设为“清除系统代理”且关闭了 TUN 模式；若异常退出导致无法上网，需在系统“设置 -> 网络和 Internet -> 代理”中手动关闭代理开关。

## 适用边界与隐私提醒

* **适用人群：** 自建单节点用户、需要频繁测试单个节点连通性及延迟的用户，以及习惯 Xray / sing-box 原生生态的桌面端用户。
* **局限性：** 相比 Clash 系客户端，v2rayN 在“自动测速故障转移（URL-Test）”和复杂策略组可视化编排上略显繁琐，界面偏重工程工具风格。
* **隐私边界：** 软件本身不上传任何个人数据，但会向订阅服务器请求节点列表、向内置测试 URL 发送连通性探测请求；测试 URL 可在参数设置中自行更换。

## 相关教程与延伸阅读

* [v2rayNG：Android 端配套客户端使用指南](/clients/v2rayng/)
* [sing-box 核心程序与通用代理平台介绍](/clients/sing-box/)
* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
* [服务商推荐榜](/ranking/) | [套餐价格对比](/pricing/)
