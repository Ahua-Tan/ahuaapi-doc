---
sidebarOrder: 10
---

# Cherry Studio

在支持自定义 API 的客户端里，可以用 Ahua API 与 GPT、Claude 等模型对话。官方 ChatGPT 的普通聊天使用 ChatGPT 账号，Ahua API 密钥请填到下方的 Cherry Studio 服务商设置。

## 下载安装

从 [Cherry Studio 下载页](https://cherryai.com.cn/download/v2) 或 [GitHub Releases](https://github.com/CherryHQ/cherry-studio/releases/latest) 选择与你的系统和芯片匹配的安装包。

## 添加服务商

在「设置 → 模型服务」添加自定义服务商。界面名称可能随版本变化。

| 字段 | 填写内容 |
| --- | --- |
| 服务商名称 | Ahua API |
| 服务商类型 | OpenAI（Chat Completions / OpenAI 兼容） |
| API 地址 | `https://api.ahua.live` |
| API 密钥 | 在 Ahua API 控制台创建的完整密钥 |


> 截图来自旧版指南，用于定位界面。配置时请使用本文中的最新地址。

![Cherry Studio 添加服务商界面](/images/cherry-provider.webp)

启用服务商。有请求路径预览时，核对结尾是 `/v1/chat/completions`。

## 添加模型并测试

1. 拉取模型列表，点目标模型旁边的加号。也可以从控制台复制完整模型 ID 手动添加。
2. 新建对话，选择 Ahua API 服务商下刚添加的模型，发送「请只回复：连接成功」。
3. 到 Ahua API 控制台的「使用日志」核对时间、模型和令牌名称。

![Cherry Studio 启用服务商和添加模型示意](/images/cherry-models.webp)

遇到问题时参照[常见报错](../support/troubleshooting.md)。
