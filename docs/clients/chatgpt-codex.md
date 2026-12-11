---
sidebarOrder: 40
---

# ChatGPT 桌面版 Codex 接入（CC Switch / Codex++）

这篇教程教你在 Windows 上使用 GPT 编程模型。配置完成后，在 **ChatGPT 桌面版的 Codex 编程界面**里选择 Ahua API 提供的模型。

::: warning 先分清 ChatGPT 和 Codex
ChatGPT 里的普通聊天页面使用 ChatGPT 账号和它自己的模型，不能把 Ahua API 密钥填进去替换普通聊天模型。本文配置的是 ChatGPT 桌面版中的 **Codex 编程功能**，API 用量按 Ahua API 账号和密钥计费。
:::

## 先准备好

1. 有可用的 Ahua API 账号，并确认账号余额、模型权限正常。
2. 在 [Ahua API 控制台](https://api.ahua.live/)创建一把 API 密钥，复制完整密钥。不同客户端建议使用不同密钥，方便查看用量和单独禁用。
3. 打开[模型广场](https://api.ahua.live/pricing)或控制台，记下当前密钥能用的**完整模型 ID**。模型显示名称和模型 ID 可能不同。
4. 安装 ChatGPT 桌面版，从方案一的 CC Switch 和方案二的 Codex++ 中选一种来配置 Codex。两种管理工具不要同时使用。

## Windows 下载

Intel 或 AMD 的 64 位 Windows 电脑请选择 **x64 / x64 Setup**。ARM 电脑请选择 **ARM64**。

| 软件 | 官方下载 | 中文 / 国内访问入口 | Windows 安装包 |
| --- | --- | --- | --- |
| ChatGPT 桌面版（内含 Codex） | [OpenAI 下载页](https://chatgpt.com/download/)<br>[Microsoft Store 官方页面](https://apps.microsoft.com/detail/9plm9xgg6vks) | **[下载 ChatGPT 完整离线安装包（x64 EXE）](http://tanahua.cn:8080/d/%E6%9C%AC%E5%9C%B0%E5%AD%98%E5%82%A8/%E8%BD%AF%E4%BB%B6%E8%B5%84%E6%BA%90%E5%BA%93/ChatGPT-Offline-Setup-x64.exe?sign=xJR2T83Dd6NMIEBtad5OHrabxu3XBvfGQ7UlWzdfal4=:0)** | x64 电脑下载后双击安装。ARM 电脑请使用下方的官方 ARM64 MSIX。 |
| CC Switch | [GitHub 最新版本](https://github.com/farion1231/cc-switch/releases/latest) | [CC Switch 中文官网 Windows 下载页](https://ccswitch.io/download) | 选择 `Windows` 下载 x64 `.msi`；ARM 电脑选择文件名带 `arm64` 的安装包 |
| Codex++（可选） | [GitHub 最新版本](https://github.com/BigPizzaV3/CodexPlusPlus/releases/latest) | [Codex++ 中文官网与教程](https://codexpp.cc/guide.html) | 下载最新版本里的 `CodexPlusPlus-*-windows-x64-setup.exe` |

### 双击安装 ChatGPT（Windows x64）

1. 点击表格中的 **下载 ChatGPT 完整离线安装包（x64 EXE）**。
2. 下载完成后，打开「下载」文件夹，双击 `ChatGPT-Offline-Setup-x64.exe`。出现管理员权限提示时，点「是」。
3. 等安装完成，在 Windows「开始」菜单搜索并打开 **ChatGPT**。

这个 EXE 由本站使用 OpenAI 官方完整应用和离线许可证封装，可以离线安装。登录和使用 ChatGPT 需要联网。

::: details 官方 MSIX 安装方式（x64 / ARM64）
下载对应的 [x64 MSIX](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-x64.msix) 或 [ARM64 MSIX](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-arm64.msix)，再下载[离线许可证](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-License.xml)。

1. 如果浏览器打开了许可证页面，右键下载链接，选择「链接另存为」，文件名保留 `ChatGPT-License.xml`。
2. 把安装包和许可证放进同一个文件夹。把安装包重命名为 `ChatGPT.msix`，然后在文件资源管理器中点击地址栏，复制这个文件夹的路径。
3. 打开「开始」菜单，搜索 **Windows PowerShell**，选择「以管理员身份运行」。粘贴下面这行，把引号里的文字换成刚复制的文件夹路径，按回车。

   ```powershell
   Set-Location -LiteralPath "在这里粘贴文件夹路径"
   ```

4. 粘贴下面的安装命令，按回车。命令完成后，从「开始」菜单搜索并打开 **ChatGPT**。

   ```powershell
   Add-AppxProvisionedPackage -Online -PackagePath .\ChatGPT.msix -LicensePath .\ChatGPT-License.xml -Regions all
   ```

下载后的两个文件可以复制到另一台电脑上离线安装。打开 ChatGPT 登录和使用时需要联网。参见 [OpenAI 官方离线安装说明](https://learn.chatgpt.com/docs/enterprise/windows-deployment#install-from-an-offline-package)。
:::

如果你打算用终端里的 Codex 命令行而不是 ChatGPT 桌面版，还需要按 [OpenAI 官方说明](https://developers.openai.com/codex/cli/)安装 Codex CLI。使用 ChatGPT 桌面版的读者不需要安装命令行工具。

> CC Switch 和 Codex++ 的安装包会随版本更新，以上链接会显示最新文件。CC Switch 官网提供 Windows 安装包下载；Codex++ 中文官网提供教程和下载入口，安装包仍从其 GitHub Releases 下载。不要使用来历不明的网盘安装包。

## 方案一：ChatGPT 桌面版 + CC Switch

如果你平时在 ChatGPT 桌面版里打开 Codex，按这个方案操作。CC Switch 负责把 Codex 发出的请求转到 Ahua API。本站当前公开文档列出 OpenAI Chat Completions 接口，因此要在 CC Switch 里选择 **Chat Completions 上游格式并启用本地路由**。不要把 Codex 原生 Responses 地址直接填成本站 API 地址。

### 第一步：安装并打开软件

1. 按上方链接安装 ChatGPT 桌面版并打开一次，在左侧确认能看到 **Codex**。然后完全退出 ChatGPT。
2. 安装并打开 CC Switch。
3. 在 CC Switch 左侧应用列表里选 **Codex**。如果提示未检测到 Codex，请确认 ChatGPT 桌面版已安装并启动过，再回到 CC Switch 刷新应用状态。

### 第二步：创建 Ahua API 连接

1. 在 CC Switch 顶部切换到 **Codex**，点击页面里的 **添加供应商 / Add Provider**，选择“自定义配置 / Custom Configuration”。
2. 填写名称、API Key 和 API Endpoint，再展开“高级选项”。

| 字段 | 填写内容 |
| --- | --- |
| 名称 / 供应商名称 | `Ahua API` |
| API Key / 密钥 | 刚才从 Ahua API 控制台复制的完整密钥 |
| API Endpoint / Base URL | `https://api.ahua.live/v1` |
| Upstream Format / 上游格式（高级选项） | `Chat Completions (routing required)` |
| Model Mapping / 模型映射 | 显示名称和实际请求模型都填写控制台中当前密钥可用的完整模型 ID |
| Default Model / 默认模型 | 选择上面添加的模型；如果留空，CC Switch 使用模型映射第一行 |

3. 点模型输入框旁的“获取模型”按钮，选择可用模型。若获取不到，按表格手动添加模型 ID。点击保存。

::: tip Base URL 怎么填
这里填到 `/v1` 结束：`https://api.ahua.live/v1`。不要再额外添加 `/chat/completions`，也不要重复添加 `/v1/v1`。
:::

### 第三步：开启路由模式

1. 在 CC Switch 左侧选择 **Codex**，页面顶部切换到 **Routing / 路由**。
2. 点击 **Start routing / 开始路由**。回到路由页的供应商卡片，点 `Ahua API` 卡片上的 **Route here / 路由到此处**。
3. 确认页面顶部的路由模式显示为“正在使用”。CC Switch 会在本机接收 Codex 的 Responses 请求，转换成 Chat Completions 后转发给 Ahua API，再把回复转换回 Codex 能读取的格式。
4. 保持 CC Switch 正在运行。退出时会回到直连配置；下次打开 CC Switch 后再次启用路由。

### 第四步：在 Codex 里发起第一次请求

1. 重新打开 ChatGPT 桌面版，在左侧进入 **Codex**。
2. 新建一个任务，在模型选择器中选刚配置的模型。若没有显示，确认 CC Switch 路由正在运行，并重启 ChatGPT 桌面版。
3. 输入简单任务，例如：`请只回复：连接成功`。
4. 收到回复后，打开 [Ahua API 控制台](https://api.ahua.live/)的“使用日志”，核对刚才的时间、模型和密钥名称。能看到对应记录，就说明请求已通过 Ahua API 发出。

如果你使用的是 Codex CLI，则在终端运行 `codex`，并按相同步骤在模型选择器里选刚配置的模型。

## 方案二：ChatGPT 桌面版 + Codex++

如果你更习惯点开桌面程序使用 Codex，按这个方案操作。Codex++ 是另一个 Codex 配置和连接管理工具，可与 ChatGPT 桌面版配合。它有“聚合”和“直连”两种方式；这里选 **聚合**，让 Codex++ 在本机把 Codex 的 Responses 请求转换成本站支持的 Chat Completions 格式。**不要同时用 CC Switch 和 Codex++ 管理同一份 Codex 配置**，否则可能互相覆盖。

1. 从上方 ChatGPT 下载页安装桌面版。首次打开后，确认左侧菜单能看到 **Codex**，然后完全退出 ChatGPT。
2. 从[官方版本页](https://github.com/BigPizzaV3/CodexPlusPlus/releases/latest)下载 Windows x64 安装包 `CodexPlusPlus-*-windows-x64-setup.exe` 并安装。
3. 打开 **Codex++ 管理工具**，进入「Codex → 连接与供应商」，点击「添加供应商」，选择 **API Key**。
4. 填写名称 `Ahua API`、完整 API Key、Base URL `https://api.ahua.live/v1`，上游协议选 **Chat** / **OpenAI Chat Completions**。保存后等它获取模型列表；如果没有自动出现模型，点「从上游获取」，再选控制台中当前密钥可用的完整模型 ID。
5. 在「连接与供应商」顶部选 **聚合**，打开 Ahua API 供应商开关，并把刚才的模型设为默认模型。
6. 进入「本地服务 → 服务与接入」，确认 **Codex** 已启用并显示运行中。
7. 回到「Codex → 连接与供应商」，点击「启动 Codex」。使用桌面版里的 Codex 编程界面，选择 Ahua API 的模型，发送 `请只回复：连接成功`，再到控制台“使用日志”确认请求。

如果你的 Codex++ 版本没有 **Chat / OpenAI Chat Completions** 上游协议，或「本地服务 → 服务与接入」里没有 Codex，请升级到官方最新版并查看[官方使用教程](https://codexpp.cc/guide.html)。本站公开接口说明目前以 Chat Completions 为准；Codex 原生 `Responses` 直连需要服务端明确支持后才能使用。

## 常见问题

| 现象 | 处理方法 |
| --- | --- |
| 普通 Chat 页面还是原来的模型 | 本文只配置 Codex 编程功能。普通 Chat 页面继续使用 ChatGPT 自己的模型。 |
| 找不到刚添加的模型 | 检查模型映射中是否有完整模型 ID；CC Switch 用户确认路由已启动，Codex++ 用户从 Codex++ 入口启动桌面应用。 |
| 提示 401 / Invalid token | 重新复制完整 API Key，确认密钥没有过期、禁用或多出空格。 |
| 提示 403 / 没有权限 | 到控制台检查账号分组和密钥的模型权限、额度及 IP 限制。 |
| 提示 404 / Not Found | 确认 Base URL 是 `https://api.ahua.live/v1`，没有重复 `/v1`，也没有手动追加 `/chat/completions`。 |
| 提示连接本机失败 | 打开 CC Switch / Codex++，确认对应的本地路由或代理已经启动。 |
| 请求成功但模型效果异常 | 核对选择的完整模型 ID。模型能力和可用性以控制台当前展示为准。 |

分享错误截图或日志前，请遮住 API Key、登录凭据和聊天内容。仍无法解决时，请按[售后联系页](../support/contact.md)反馈，并提供错误原文和发生时间。
