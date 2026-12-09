---
sidebarOrder: 10
---

# 快速开始

准备好 Ahua API 账号后，按下方步骤创建 API 密钥、选择模型，再配置你使用的客户端。

## 创建 API 密钥

1. [登录 Ahua API](https://api.ahua.live/login)，进入控制台的「API 密钥」或「API 令牌」页面。
2. 创建一把客户端专用的密钥，名称可以填写客户端名称。选择包含目标模型且账号有权使用的分组。初次测试可设置较小额度和合适的有效期。
3. 从密钥列表复制完整密钥。发起调用前，确认账户和密钥都还有可用额度。


> 截图来自旧版指南，用于定位界面。配置时请使用本文中的最新地址。

![创建 API 密钥操作示意](/images/create-api-key.webp)

::: warning 密钥填法
客户端的 API Key 字段填控制台创建的完整密钥。把密钥留在客户端或终端，分享截图前先遮盖。
:::

## 选择模型

打开[模型广场](https://api.ahua.live/pricing)，核对分组、价格并复制完整的模型 ID。客户端支持获取模型列表时，优先从当前密钥实际返回的列表选择。

## 复制对应的地址

| 客户端 | 地址 | 填写位置 |
| --- | --- | --- |
| [Cherry Studio](../clients/cherry-studio.md) | `https://api.ahua.live` | OpenAI API 地址，由客户端补全路径 |
| [DeepSeek Harness](../clients/deepseek-harness.md) | `https://api.ahua.live/v1` | API 地址 / Base URL |
| [腾讯 WorkBuddy](../clients/workbuddy.md) | `https://api.ahua.live/v1/chat/completions` | 接口地址 |
| [ChatGPT 桌面版 Codex](../clients/chatgpt-codex.md) | `https://api.ahua.live/v1` | 配合 CC Switch 本地路由或 Codex++ 协议转换 |

按自己客户端的那一行填写，并在新会话里选中 Ahua API 下的模型。发送「请只回复：连接成功」，再到控制台的「使用日志」核对调用。也可以直接用 [API 参考](../api/openai-compatible.md)中的终端命令。
