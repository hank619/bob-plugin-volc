# 火山机器翻译（Bob 插件）

[English](README.md) | [中文](README.zh-CN.md)

对接[火山引擎豆包语音机器翻译大模型](https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation?lang=zh)（`matx_translate`）的 Bob 翻译插件。

**本插件面向 Bob 社区版开发与验证**（推荐 [Bob 0.10.3](https://github.com/ripperhe/Bob/releases/tag/v0.10.3)），最低要求 Bob `0.5.0`。商店版通常也可安装使用，但未作为主目标环境单独验证。

## 功能

- 调用火山机器翻译大模型接口完成文本翻译
- 支持自动检测源语言
- 支持按段落分批请求（单批最多 16 条）
- 支持两种鉴权方式：新版 API Key / 旧版 App ID + Access Key
- 可选术语词典、术语表 ID / 名称
- 兼容社区版 `completion` 与商店版 `query.onCompletion` 回调

## 下载与安装

1. 安装 [Bob 社区版 0.10.3](https://github.com/ripperhe/Bob/releases/tag/v0.10.3)（或其他 ≥ `0.5.0` 的版本）
2. 前往 [Releases](https://github.com/hank619/bob-plugin-volc/releases) 下载最新 `bob-plugin-volc-*.bobplugin`
3. 双击安装包，按 Bob 提示完成安装
4. 在 Bob 偏好设置中启用「火山机器翻译」，并填写鉴权信息

安装包只发布在 GitHub Releases，仓库不跟踪构建产物。

## Bob 版本兼容性

| Bob 版本 | 支持情况 |
| --- | --- |
| Bob 社区版 `0.10.3` | **主目标环境**，已按社区版回调方式适配 |
| Bob `0.5.0` 及以上 | 支持基础翻译与插件配置 |
| Bob 商店版 `1.8.0+` | 一般可用；密文输入框等 UI 能力按商店版能力展示 |

社区版没有商店版全部设置面板能力（例如部分 `textConfig` 表现可能不同），但不影响翻译主流程。

## 配置项

| 配置 | 说明 |
| --- | --- |
| 鉴权方式 | `新版 API Key` 或 `旧版 App ID + Access Key` |
| API Key | 新版控制台密钥，对应请求头 `X-Api-Key` |
| App ID | 旧版控制台 APP ID，对应 `X-Api-App-Key` |
| Access Key | 旧版控制台 Access Token，对应 `X-Api-Access-Key` |
| 术语词典（可选） | JSON 对象，如 `{"字节跳动":"ByteDance"}`，优先级高于术语表 |
| 术语表 ID（可选） | 火山术语管理平台中的表 ID |
| 术语表名称（可选） | 火山术语管理平台中的表名称 |

密钥请自行在[火山引擎控制台](https://console.volcengine.com/)获取，不要把真实密钥写入仓库或分享给他人。

## 支持语言

支持 `auto` 以及简体中文、繁体中文、英语、日语、韩语、法语、德语、西班牙语、葡萄牙语、俄语、阿拉伯语、意大利语、荷兰语、波兰语、罗马尼亚语、瑞典语、丹麦语、挪威语、芬兰语、匈牙利语、捷克语、克罗地亚语、希腊语、希伯来语、土耳其语、乌克兰语、泰语、越南语、印尼语、马来语、菲律宾语、印地语等（与火山文档语言表对齐）。

## 本地打包

需要本机已安装 `bash`、`zip`、`node`。

```bash
./build.sh
```

成功后会在 `dist/` 生成：

```text
bob-plugin-volc-<version>.bobplugin
```

## 相关链接

- Bob 社区版：https://github.com/ripperhe/Bob/releases/tag/v0.10.3
- 火山机器翻译 API 文档：https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation?lang=zh
- 本仓库 Releases：https://github.com/hank619/bob-plugin-volc/releases
