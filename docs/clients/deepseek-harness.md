---
sidebarOrder: 20
---

# DeepSeek Harness

从 [DeepSeek Harness 官网](https://www.deepseek.com/harness/)下载安装。打开设置，在模型页面点击「添加模型提供商」，选择自定义模型 API。


> 截图来自旧版指南，用于定位界面。配置时请使用本文中的最新地址。

![DeepSeek Harness 添加模型提供商示意](/images/harness-add-provider.webp)

## 填写提供商参数

| 字段 | 填写内容 |
| --- | --- |
| Provider ID | `ahua-api` |
| 显示名称 | Ahua API |
| API 地址 | `https://api.ahua.live/v1` |
| API 协议 | OpenAI Chat Completions |
| API 密钥 | 在 Ahua API 控制台创建的完整密钥 |

![DeepSeek Harness 自定义模型 API 表单示意](/images/harness-provider.webp)

## 添加目录里的模型

在模型目录拉取或手动添加模型。模型 ID 以当前密钥可用的列表为准。保存后新建对话，选中 Ahua API 提供商下的模型并发送「请只回复：连接成功」。去 Ahua API 控制台的「使用日志」核对此次调用。

遇到问题时参照[常见报错](../support/troubleshooting.md)。
