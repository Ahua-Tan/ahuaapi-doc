---
sidebarOrder: 10
---

# OpenAI 兼容接口

Base URL 为 `https://api.ahua.live/v1`。请求用 API 密钥认证，模型 ID 以当前密钥权限为准。

| 操作 | 请求 |
| --- | --- |
| 查询模型 | `GET /v1/models` |
| 发起聊天 | `POST /v1/chat/completions` |

## 在 PowerShell 里列出模型并试聊

以下命令在运行时提示输入密钥。查询模型后，从返回的列表选择一个完整的模型 ID。

```powershell
$secret = Read-Host 'Ahua API Key' -AsSecureString
$credential = [pscredential]::new('ahua', $secret)
try {
    $headers = @{ Authorization = 'Bearer ' + $credential.GetNetworkCredential().Password }
    $models = Invoke-RestMethod 'https://api.ahua.live/v1/models' -Headers $headers
    $models.data | Select-Object -ExpandProperty id

    $model = Read-Host '请输入模型 ID'
    $payload = @{ model = $model; messages = @(@{ role = 'user'; content = 'Reply with: OK' }) }
    $reply = Invoke-RestMethod 'https://api.ahua.live/v1/chat/completions' -Method Post -Headers $headers -ContentType 'application/json' -Body ($payload | ConvertTo-Json -Depth 4)
    $reply.choices[0].message.content
} finally {
    Remove-Variable headers, credential, secret -ErrorAction SilentlyContinue
}
```

模型列表在响应的 `data[].id`。普通非流式聊天的回复文本在 `choices[0].message.content`。收到回复后，可以到控制台确认调用记录。接口报错时参照[常见报错](../support/troubleshooting.md)。

## 在 macOS 或 Linux 的 Bash 里查询模型

运行后在终端输入 API 密钥。输入内容不会回显。

```bash
read -r -s -p 'Ahua API Key: ' AHUA_API_KEY
printf '\n'
printf 'header = "Authorization: Bearer %s"\n' "$AHUA_API_KEY" |
  curl --silent --show-error --config - 'https://api.ahua.live/v1/models'
unset AHUA_API_KEY
```
