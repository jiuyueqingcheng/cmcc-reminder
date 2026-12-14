# 中国移动 · 签到提醒

用 Surge iOS 每天发一条通知，提醒你打开中国移动 App 的「签到有礼」手动签到。即使当天已签到，通知也会照常发送。模块无需 MITM，不读取 Cookie，也不查询或提交签到。

## 安装

1. 在 iPhone 设置中允许 Surge 发送通知。若已安装其他签到模块，请检查是否需要停用，以免重复提醒。
2. 打开 Surge → 模块 → 添加，粘贴下面的链接并启用模块。

```
https://raw.githubusercontent.com/jiuyueqingcheng/cmcc-reminder/main/cmcc-reminder.sgmodule
```

## 参数

在 Surge 的模块参数中填写单个数值，保存后按设备本地时间生效。

| 参数 | 默认值 | 可填内容 |
| --- | --- | --- |
| `hour` | `8` | 0 至 23 的整数 |
| `minute` | `10` | 0 至 59 的整数 |
| `open_page` | `false` | 填 `true` 后，点击通知会尝试打开活动页。填 `false` 时只提醒。 |

例如每天晚上 9 点 05 分提醒，填 `hour=21` 和 `minute=5`。想先试一下，可将时间设为几分钟后，收到通知后再改回日常时间。

通知跳转需要 Surge iOS 5.11.0 或更高版本。活动页面可能要求登录或仅支持在 App 内访问。若无法打开，请在中国移动 App 内进入「签到有礼」。签到结果以 App 显示为准。

模块启用了 `wake-system`。请保持 Surge 运行。iOS 通知权限、专注模式和系统调度都可能影响提醒送达时间。
