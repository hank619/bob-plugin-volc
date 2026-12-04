#!/usr/bin/env bash
# 打包 Bob 插件为 .bobplugin（本质是 zip，根目录需含 info.json / main.js）

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
SRC_DIR="${ROOT_DIR}/src"
DIST_DIR="${ROOT_DIR}/dist"

VERSION="$(node -p "require('${SRC_DIR}/info.json').version")"
PLUGIN_NAME="bob-plugin-volc"
OUTPUT="${DIST_DIR}/${PLUGIN_NAME}-${VERSION}.bobplugin"

mkdir -p "${DIST_DIR}"
rm -f "${OUTPUT}"

(
  cd "${SRC_DIR}"
  zip -q -r "${OUTPUT}" info.json main.js lang.js
)

echo "已生成: ${OUTPUT}"
shasum -a 256 "${OUTPUT}"
