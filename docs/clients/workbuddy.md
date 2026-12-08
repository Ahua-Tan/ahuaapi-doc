---
sidebarOrder: 30
---

# 腾讯 WorkBuddy

从 [WorkBuddy 官网](https://www.workbuddy.cn/)下载安装，先登录 WorkBuddy。在「设置 → 模型 → 添加模型」选择「自定义 / Custom」。


> 截图来自旧版指南，用于定位界面。配置时请使用本文中的最新地址。

![WorkBuddy 模型设置和添加按钮示意](/images/workbuddy-add-model.webp)

## 填写模型参数

| 字段 | 填写内容 |
| --- | --- |
| 提供商 | 自定义 / Custom |
| 接口地址 | `https://api.ahua.live/v1/chat/completions` |
| API KEY | 在 Ahua API 控制台创建的完整密钥 |
| 模型名称 | 当前分组可用的完整模型 ID |
| 自定义协议 | 关闭，使用标准 Chat Completions 路径 |

![WorkBuddy 自定义提供商和完整接口地址示意](/images/workbuddy-provider.webp)

## 切换当前会话的模型

保存配置并新建任务，在模型选择器的「自定义模型」里选择刚添加的模型。发送「请只回复：连接成功」，再到 Ahua API 控制台核对使用日志。

如果任务需要工具调用、图像输入或推理选项，请先确认模型和对应线路支持，再开启设置。设置里找不到「模型」时，先检查客户端版本和登录状态。
