---
title: 服务端模组列表
description: 本服务器的服务端安装的模组列表
---

> ### 注意
>
> 这是服务端模组列表，客户端不需要完全一致，你可以不安装任何模组，也可以安装一些仅客户端的模组  

我们在服务端安装模组的原则：  
1. 不破坏任何原版游戏体验、不破坏生电机器  
2. 客户端不安装也能正常进入游戏  

出于稳定性考虑，服务端的模组常常落后于最新版本，在大多数情况下，不会影响正常游玩<span class="heimu" title="你知道的太多了">其实就是懒</span>

当然，这里也有一些客户端也可以安装的模组，例如 [Lithium](https://modrinth.com/mod/lithium) 可以带来性能优化，[Jade](https://modrinth.com/mod/jade) 可以提供物品信息显示，如果在客户端安装它们，可以带来更好的体验。这是 **可选** 的  

以下为服务器当前启用的模组（不包含已禁用的模组）

### 性能优化与修复
尽可能不改变原版机制，保障生电机器稳定与服务器流畅

| 模组名称 | 用途 |
| --- | --- |
| [C2ME](https://modrinth.com/mod/c2me-fabric) | 并发区块管理引擎，优化性能 |
| [Chunk Sending](https://www.curseforge.com/minecraft/mc-mods/chunk-sending-forge-fabric) | 优化区块数据包分发 |
| [LazyDFU](https://modrinth.com/mod/lazydfu) | 加速游戏启动 |
| [Lithium](https://modrinth.com/mod/lithium) | 优化实体与红石计算 |
| [MemoryLeakFix](https://modrinth.com/mod/memoryleakfix) | 修复内存泄漏 |
| [PacketFixer](https://modrinth.com/mod/packet-fixer) | 修复数据包问题 |
| [Spark](https://modrinth.com/mod/spark) | 性能分析工具 |
| [Starlight](https://modrinth.com/mod/starlight) | 光照引擎优化 |
| [TooFast](https://modrinth.com/mod/too-fast) | 移除服务端速度检测 |

### 生电与技术支持
为生电玩家提供便利

| 模组名称 | 用途 |
| --- | --- |
| [Carpet](https://modrinth.com/mod/carpet) | 原版技术控制模组 |
| [Carpet AS Addition](https://modrinth.com/mod/carpet-as-addition) | Carpet 附加包，假人 UI 高亮 |
| [Carpet Extra](https://modrinth.com/mod/carpet-extra) | Carpet 扩展 [^1] |
| [Gugle Carpet Addition](https://modrinth.com/mod/gca) | Carpet 附加包，增强假人管理 |
| [Ivan Carpet Addition](https://modrinth.com/mod/ivan-carpet-addition) | Carpet 扩展，技术工具 |
| [No Chat Reports](https://modrinth.com/mod/no-chat-reports) | 禁用聊天举报 |

### 安全与管理系统
服务器基础运维、权限与反作弊

| 模组名称 | 用途 |
| --- | --- |
| [Auto Log Remover](https://modrinth.com/mod/auto-log-remover) | 自动删除旧的日志 [^2] |
| [BanHammer](https://modrinth.com/mod/banhammer) | 管理员惩罚工具（封禁/禁言/踢出） |
| [EasyAuth](https://modrinth.com/mod/easyauth)<sup>[查看相关页面](/my-server-docs/account)</sup> | 离线服务器认证模组 |
| [Inv View](https://modrinth.com/mod/invview) | 允许管理员查看或编辑玩家背包以及末影箱 |
| [JLine4MCDSrv](https://modrinth.com/mod/jline4mcdsrv) | 控制台增强（命令历史、自动补全） |
| [Ledger](https://modrinth.com/mod/ledger)<sup>[查看相关页面](/my-server-docs/search)</sup> | 行为记录与回滚 |
| [LuckPerms](https://modrinth.com/mod/luckperms) | 权限管理 |
| [Vanish](https://modrinth.com/mod/vanish) | 管理员隐身 |
<!--由于服务器没有 SSL 证书，且无法本地部署Agent，没有实际作用，因此在2026年11月24日关闭此模组 | MCPServer | 允许 AI Agent 监控、管理服务器 | -->

### JE/BE 互通
实现 Java 版与基岩版互通

| 模组名称 | 用途 |
| --- | --- |
| [Floodgate](https://modrinth.com/mod/floodgate) | 基岩版账号接入 Java 版 |
| [Geyser](https://modrinth.com/mod/geyser)<sup>[查看相关页面](/my-server-docs/bedrock)</sup> | Java/基岩版协议转换代理 |
| [Hurricane](https://modrinth.com/mod/hurricane) | Geyser 辅助模组，修复基岩版体验问题 |

### 显示与信息交互
提供更丰富的信息显示

| 模组名称 | 用途 |
| --- | --- |
| [BlueMap](https://modrinth.com/mod/bluemap) | 生成 3D 网页地图 |
| [Jade](https://modrinth.com/mod/jade) | 显示方块/实体信息 |
| [JEI (Just Enough Items)](https://modrinth.com/mod/jei) | 物品配方查看 [^3] |
| [Just Enough Resources](https://modrinth.com/mod/just-enough-resources-jer) | JEI 附属，查看资源分布 |
| [MiniMOTD](https://modrinth.com/mod/minimotd) | 自定义 MOTD |
| [SkinRestorer](https://modrinth.com/mod/skinrestorer)<sup>[查看相关页面](/my-server-docs/skin)</sup> | 皮肤管理 |
| [TAB](https://modrinth.com/mod/tab-was-taken) | 多功能信息显示（Tab 列表/计分板） |

### 前置库与基础 API
其他模组的前置模组

| 模组名称 | 用途 |
| --- | --- |
| [Cupboard](https://www.curseforge.com/minecraft/mc-mods/cupboard) | 开发前置库（配置框架、崩溃追踪） |
| [Fabric API](https://modrinth.com/mod/fabric-api) | Fabric 模组基础 API |
| [Fabric Language Kotlin](https://modrinth.com/mod/fabric-language-kotlin) | Kotlin 语言支持库 |
| [Fabric Permissions API](https://modrinth.com/mod/fabric-permissions-api) | 权限 API |
| [Forge Config API Port](https://modrinth.com/mod/forge-config-api-port) | 将 Forge 配置系统移植到 Fabric |
| [OtterLib](https://modrinth.com/mod/otterlib) | 前置库模组 |
| [Text Placeholder API](https://modrinth.com/mod/placeholder-api) | 文本占位符解析库 |
| [Vanilla Permissions](https://modrinth.com/mod/vanilla-permissions) | 原版命令权限检查 |

### 社交与娱乐
不破坏原版数值和规则，仅增加互动乐趣

| 模组名称 | 用途 |
| --- | --- |
| [Kiss](https://modrinth.com/mod/kiss-fabric)<sup>[查看相关页面](/my-server-docs/kiss)</sup> | 在其他玩家附近快速蹲起时冒爱心，或通过 `/kiss` 亲吻其他玩家 |
| [Sit!](https://modrinth.com/mod/sit) | 允许玩家坐下 |

---
**由衷的感谢以上所有 Mod 的开发者**

## 注释

[^1]: 在 **Carpet Extra** 提供的功能中，为了确保不破坏原版机制，我们只启用了 **精准方块放置协议** ，以便在使用 **Litematica** 的 **简单放置** 时的方块的朝向正确
[^2]: 本服务器目前采用较为保守的配置以防万一，超过 **365** 天的日志即删除  
[^3]: 当服务端未安装 JEI 时，客户端无法将配方快速转移至合成