---
title: 开始
description: 了解如何下载启动器，并安装实例、开始游戏
---

> 有能力请支持正版  

> 我们 JE/BE 互通，BE 请见 [基岩版](/my-server-docs/bedrock)

此页面包括：
- 如何安装启动器
- 如何安装游戏实例
- 如何进入游戏

## 启动器安装指南  

什么是启动器？[术语页面](/my-server-docs/term#启动器)

<details>
<summary><strong>桌面（Windows/Linux/MacOS）</strong></summary>

- **推荐启动器**：HMCL（Hello Minecraft! Launcher）
- **下载地址**：[HMCL 官网下载页](https://hmcl.huangyuhui.net/download/)
- **安装步骤**：
  1. 下载 **对应系统** 的安装包  
  2. 安装或解压，并等待完成
  ![HMCL 启动器界面](/my-server-docs/images/hmcl.png)

</details>

<details>
<summary><strong>Android</strong></summary>

- **推荐启动器**：FCL（FoldCraftLauncher）
- **下载地址**：[FCL GitHub Releases](https://github.com/FCL-Team/FoldCraftLauncher/releases)
- **安装步骤**：
  1. 使用浏览器打开网页， **而不是在社交平台内** （比如微信或者 QQ）
  ![FCL GitHub Releases](/my-server-docs/images/fcl_releases.png)
  2. 下滑找到 **“Assets”** 或 **“资源”** 栏  
  ![FCL Assets](/my-server-docs/images/fcl_assets.png)
  3. 选择 **符合你的设备类型的.apk 安装包** ，如果不知道选择什么请直接下载 `FCL-release-版本号-all.apk`  
  4. 开始安装，等待安装完毕
  5. 关于环境，推荐选择 **Java 21** ，较稳定  
  
  考虑到 GitHub 并不稳定，也可以前往 [FCL 下载站](https://foldcraftlauncher.cn/html/down.html?id=0)下载  
  ![FCL 启动器界面](/my-server-docs/images/fcl.png)
</details>

<details>
<summary><strong>iOS</strong></summary>

- **推荐启动器**：Amethyst
- **下载地址**：[GitHub Actions](https://github.com/AngelAuraMC/Amethyst-iOS/actions)
- **安装步骤**：  
  *注意，你的设备需要可以侧载，例如 `Troll Store` 或 `Side Store`，同时需要一个 GitHub 账号*  
  1. 找到最新的 workflow（工作流程）（最新的也就是最上面的）  
  ![Workflows](/my-server-docs/images/amethyst_github_workflows.png)
  2. 点击进入页面
  ![Workflow Page](/my-server-docs/images/amethyst_workflow_page.png)
  3. 下滑找到 **Artifacts** 或 **附件**  
  4. 选择符合你的侧载方式的安装包，或直接下载 `org.angelauramc.amethyst-ios.ipa.zip`  
  5. 解压文件
  6. 通过你的侧载方式安装里面的 `.ipa` 文件
  ![Amethyst](/my-server-docs/images/amethyst.png)  
  图里稍微出了些差错，不必在意  
  **🎉恭喜你成功了！超越了全中国 99%的人** 

</details>

关于 **鸿蒙系统** ，请尝试卓易通搭配 Android 的教学，如果遇到 FCL 无法正常启动游戏的问题，尝试找到 JVM 参数设置（或 Java 参数设置），添加 `-XX:UseSVE=0` ，或尝试特定版本的 Java，例如 Java 25，或者自行寻找社区方案。  

## 安装实例

<details>
<summary><strong>HMCL</strong></summary>

1. 进入 **下载** 页面，找到 **1.20.1** ， **注意不是 1.21.1**
![HMCL 下载界面](/my-server-docs/images/download_page_hmcl.png)
2. 点击进入安装界面，如果你不需要安装模组，则不需要安装除游戏本体以外的任何东西，实例名称建议英文，不要包含特殊字符，点击安装按钮开始
3. 等待安装完成

</details>

<details>
<summary><strong>FCL</strong></summary>

1. 在左侧菜单栏中点击从上往下第三个图标进入下载页面
![FCL 下载界面](/my-server-docs/images/download_page_fcl.png)
2. 找到 **1.20.1** 并点击进入安装界面， **注意不是 1.21.1**
3. 如果你不需要安装模组，则不需要安装除游戏本体以外的任何东西，实例名称建议使用英文，不包含特殊字符，点击安装按钮开始
4. 等待安装完成

</details>

</details>

<details>
<summary><strong>Amethyst</strong></summary>

1. 在左侧菜单栏中点击从上往下第二个图标 **Profiles** 或其他中文译名，总之认准草方块图标  
![Profiles](/my-server-docs/images/amethyst_profiles.png)
2. 在右上角点击加号图标  
![Create Profile](/my-server-docs/images/amethyst_create_profile.png)
3. 如果没有装模组的需求，选择 **Vanilla** 或 **原版** ，否则选择 **Fabric/Quilt**  
4. **Name** 或 **名称** 项建议纯英文，不要包含特殊字符，渲染器建议选择 **MobileGlues** ，点击 **Version** 或 **版本** 
5. 选择 **1.20.1**  
6. 游戏目录可以是默认的  
7. 点击右上角 **完成** 
8. 在右下角点击 **启动游戏** ，就会开始安装，等待即可  
如你所见，iOS 系统较为封闭，然而你在这种情况下成功在 iOS 上玩上了 Minecraft JE！



</details>

## 关于游戏账户

基岩版玩家不受以下限制  

> 这并不是服务器内的 **账号**，而是 **Minecraft 游戏账户**

我们对于 ID 有限制，以确保玩家可以正常游玩

- ID 必须在 **3-16** 个字符之间  
- 只能包含英文字母（大小写均可）、数字、下划线 `_`  

什么是 ID？[术语页面](/my-server-docs/term#id)

## 进入游戏

按下 **启动游戏** 按钮，当游戏正常启动时，就意味着以上步骤都成功了  

---

🎉到这里时就证明你已经完成从安装启动器到进入服务器中的 **80%** 了🎉