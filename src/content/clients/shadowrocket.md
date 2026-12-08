---
title: "Shadowrocket（小火箭）使用指南：iOS 与 macOS 购买、订阅导入与规则分流"
h1: "Shadowrocket（小火箭）：iOS 端规则代理客户端详解"
description: "介绍 Shadowrocket 的软件定位、App Store 官方下载与识别方法、协议兼容范围、订阅导入要点、配置备份及 iOS 网络权限注意事项。"
kind: "图形客户端"
platforms:
  - iOS
  - macOS
developer: "Shadow Launch Technology Limited"
repo: "https://apps.apple.com/app/shadowrocket/id932747118"
license: "商业软件（买断制）"
status: "持续维护"
checked: "2026-12-08"
tags:
  - ios
  - macos
  - shadowrocket
  - 小火箭
published: 2026-12-08
faq:
  - q: "Shadowrocket 在中国大陆区 App Store 能搜到吗？"
    a: "不能。该应用未在大陆区 App Store 上架，需要切换至美区、港区、台区等海外 Apple ID 账号才能购买和下载。"
  - q: "网上常见的免费共享账号能用来下载小火箭吗？"
    a: "不建议。使用他人共享的 Apple ID 登录设备存在 iCloud 锁机或隐私泄露风险，建议自行注册海外 Apple ID 并通过正规礼品卡购买。"
  - q: "Shadowrocket 购买后支持在 Mac 上使用吗？"
    a: "支持 Apple Silicon（M 系列芯片）的 Mac 电脑，可在 macOS 的 App Store 已购项目中直接下载安装；Intel 芯片 Mac 不支持。"
  - q: "为什么导入订阅后右上角没有显示延迟或无法连接？"
    a: "可能是本地网络无法直接访问订阅地址（需要开启系统代理或更换网络更新），也可能是节点协议较新需要检查 App 是否已更新至最新版本。"
---

**简明答案：** Shadowrocket（俗称“小火箭”）是 iOS 生态中装机量极高的买断制规则代理客户端，协议兼容性全面且资源占用较低，适合 iPhone、iPad 及 Apple Silicon Mac 用户日常使用。**截至当前尚未进行独立网络实测，以下分析基于公开资料与协议兼容性。**

## 软件定位与背景

Shadowrocket 是专为苹果移动生态设计的网络调试与规则代理工具。自上线以来，它持续跟进主流代理协议的迭代，支持从早期的 Shadowsocks 到如今的 VLESS Reality、Hysteria2、TUIC、WireGuard 等多种协议，同时内置轻量级的规则分流引擎、DNS 覆写与请求抓包调试功能，在 iOS 端兼具“开箱即用”与“进阶可定制”的特点。

与服务端不同，Shadowrocket 仅负责在设备上建立本地 VPN 通道并转发流量，使用前仍需自行准备节点或服务商订阅。相关概念可参考[翻墙软件和机场有什么区别](/guides/fanqiang-ruanjian-vs-jichang/)。

## 开发者与官方发布渠道

* **开发商：** Shadow Launch Technology Limited
* **授权模式：** App Store 付费买断制（一次购买，同一 Apple ID 下的多台兼容设备可共享下载）
* **官方下载渠道：** `https://apps.apple.com/app/shadowrocket/id932747118`

**防假冒提醒：** 海外区 App Store 中存在部分名称相似的仿冒应用（例如图标近似、名称带有“Pro”或“VPN”字样且采用高额按周订阅收费的软件）。购买前请务必核对开发者名称为 **Shadow Launch Technology Limited**，并确认应用内无强制的“按周/按月 VIP 订阅”诱导弹窗。

## 系统与架构要求

| 设备平台 | 系统与硬件要求 | 说明 |
|---|---|---|
| iPhone / iPad | iOS / iPadOS 14.0 或更高版本 | 建议保持系统在较新版本以获得完整的 NetworkExtension 稳定性 |
| Mac | macOS 12.0+ 且搭载 Apple Silicon（M1/M2/M3/M4） | 通过 App Store“iPhone 与 iPad App”兼容运行；Intel Mac 不可用 |
| Apple TV | tvOS 17.0+ | 需在支持 tvOS 的版本中配合代理配置使用 |

## 安装与订阅导入要点

1. **账号准备：** 在 App Store 登录非中国大陆区的 Apple ID（如美区、港区、日区等），搜索 `Shadowrocket` 完成购买与安装。**切勿在系统“设置 -> iCloud”中登录来源不明的共享账号，仅在 App Store 内切换即可。**
2. **获取订阅：** 登录服务商后台，复制通用订阅链接或点击“一键导入 Shadowrocket”（部分服务商提供专属的 `shadowrocket://` 协议唤醒链接）。
3. **添加订阅：** 打开 Shadowrocket，点击右上角 `+` 号，类型选择 `Subscribe`，在 URL 栏粘贴订阅地址并保存。
4. **开启连接与授权：** 回到首页选择节点或启用全局路由（通常建议选择“配置”模式实现国内外分流），打开顶部连接开关。首次开启时系统会弹出“添加 VPN 配置”提示，需点击“允许”并验证面容 ID 或锁屏密码。

> **隐私提示：** 订阅链接包含账户鉴权信息，不要将完整链接发给他人或在社交平台截图展示。

## 核心功能与配置管理

### 1. 路由模式选择

Shadowrocket 首页提供四种常用全局路由模式：
* **配置（Config）：** 按本地配置文件中的规则分流，国内直连、海外走代理，日常最推荐。
* **代理（Proxy）：** 全部流量均通过所选节点转发，适合排查分流规则问题或临时全局需求。
* **直连（Direct）：** 所有流量不经节点，仅保留本地网络调试或去广告模块功能。
* **场景（Scene）：** 可根据 Wi-Fi 名称（SSID）或蜂窝网络状态自动切换不同节点或直连状态。

### 2. 订阅自动更新与连通性测试

在“设置 -> 订阅”中可开启“打开时更新”或“后台自动更新”，确保服务商调整节点 IP 或端口后客户端能及时同步。首页的“连通性测试”支持基于 TCP 或 URL（HTTP）的延迟检测，建议在设置中将测试方式设为 URL 测试以更准确地反映真实握手可用性。

### 3. 配置文件与模块（Modules）

在底部“配置”标签页中，用户可以导入远程规则配置文件或启用脚本模块，实现特定域名分流、自定义 DNS（如 DoH / DoQ）以及本地请求重写。

## 备份、迁移与卸载恢复

* **配置备份：** 在“设置 -> iCloud 同步”中可开启配置与节点同步（需设备登录了个人 iCloud 账号）；也可通过“配置”页面将当前规则文件导出为 `.conf` 文件保存至“文件（Files）”App 或第三方网盘。
* **卸载与权限清理：** 长按桌面图标卸载即可。若希望彻底清除系统 VPN 描述文件，可前往 iOS“设置 -> 通用 -> VPN 与设备管理”中查看并移除残留项。

## 适用边界与隐私提醒

* **适用人群：** iPhone、iPad 用户以及 Apple Silicon Mac 轻度用户；适合看重后台省电与多协议兼容的人群。
* **局限性：** 仅限苹果生态使用，不支持 Windows、Android 或 Linux；软件界面偏向工具属性，部分高级模块与规则语法对新手有一定学习门槛。若你需要与桌面端 Clash 配置文件完全一致的体验，在 iOS 端也可以了解 [Stash](/clients/stash/)。
* **隐私边界：** 客户端在本地通过 iOS NetworkExtension 接管流量。开启“HTTPS 解密”功能时会在本地安装自签名证书，仅建议在明确需要抓包调试时开启，日常使用请保持关闭。

## 相关教程与延伸阅读

* [Stash：基于 Clash 规则生态的 iOS 客户端](/clients/stash/)
* [翻墙软件和机场有什么区别？新手入门先看这篇](/guides/fanqiang-ruanjian-vs-jichang/)
* [服务商推荐榜](/ranking/) | [套餐价格对比](/pricing/)
