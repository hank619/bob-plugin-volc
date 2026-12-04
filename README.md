# Volcano Machine Translation (Bob Plugin)

[English](README.md) | [中文](README.zh-CN.md)

A Bob translation plugin for the [Volcengine Doubao Voice Machine Translation Large Model](https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation) (`matx_translate`).

**This plugin is developed and verified primarily against Bob Community Edition** (recommended: [Bob 0.10.3](https://github.com/ripperhe/Bob/releases/tag/v0.10.3)). Minimum requirement: Bob `0.5.0`. The App Store edition usually works as well, but is not the primary target environment.

## Features

- Translate text via the Volcengine machine translation large model API
- Auto-detect source language
- Batch requests by paragraph (up to 16 items per batch)
- Two auth modes: new API Key / legacy App ID + Access Key
- Optional glossary dictionary and glossary table ID / name
- Compatible with Community Edition `completion` and App Store `query.onCompletion` callbacks

## Download & Install

1. Install [Bob Community Edition 0.10.3](https://github.com/ripperhe/Bob/releases/tag/v0.10.3) (or any version ≥ `0.5.0`)
2. Download the latest `bob-plugin-volc-*.bobplugin` from [Releases](https://github.com/hank619/bob-plugin-volc/releases)
3. Double-click the package and follow Bob's prompts to install
4. Enable **火山机器翻译** in Bob Preferences and fill in your credentials

Packages are published only on GitHub Releases; build artifacts are not tracked in this repo.

## Bob Compatibility

| Bob version | Support |
| --- | --- |
| Bob Community `0.10.3` | **Primary target**, adapted for Community Edition callbacks |
| Bob `0.5.0` and above | Basic translation and plugin configuration supported |
| Bob App Store `1.8.0+` | Generally usable; some UI capabilities (e.g. secure text fields) follow App Store features |

Community Edition does not include every settings-panel capability from the App Store edition (for example, some `textConfig` behavior may differ), but the main translation flow is unaffected.

## Configuration

| Option | Description |
| --- | --- |
| Auth Mode | `New API Key` or `Legacy App ID + Access Key` |
| API Key | New console key → request header `X-Api-Key` |
| App ID | Legacy console APP ID → `X-Api-App-Key` |
| Access Key | Legacy console Access Token → `X-Api-Access-Key` |
| Glossary (optional) | JSON object, e.g. `{"字节跳动":"ByteDance"}`; takes priority over glossary tables |
| Glossary Table ID (optional) | Table ID from Volcengine glossary management |
| Glossary Table Name (optional) | Table name from Volcengine glossary management |

Get your keys from the [Volcengine Console](https://console.volcengine.com/). Do not commit real secrets to the repo or share them with others.

## Supported Languages

Supports `auto`, Simplified Chinese, Traditional Chinese, English, Japanese, Korean, French, German, Spanish, Portuguese, Russian, Arabic, Italian, Dutch, Polish, Romanian, Swedish, Danish, Norwegian, Finnish, Hungarian, Czech, Croatian, Greek, Hebrew, Turkish, Ukrainian, Thai, Vietnamese, Indonesian, Malay, Filipino, Hindi, and more (aligned with the Volcengine language table).

## Build Locally

Requires `bash`, `zip`, and `node` on your machine.

```bash
./build.sh
```

On success, the package is written to `dist/`:

```text
bob-plugin-volc-<version>.bobplugin
```

## Links

- Bob Community Edition: https://github.com/ripperhe/Bob/releases/tag/v0.10.3
- Volcengine Machine Translation API docs: https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation
- Releases: https://github.com/hank619/bob-plugin-volc/releases
