/**
 * 火山引擎机器翻译大模型 Bob 插件
 * 接口：POST /api/v3/machine_translation/matx_translate
 */

var lang = require("./lang.js");

var API_URL =
  "https://openspeech.bytedance.com/api/v3/machine_translation/matx_translate";
var RESOURCE_ID = "volc.speech.mt";
var SUCCESS_CODE = 20000000;
var MAX_BATCH_SIZE = 16;

/**
 * 兼容社区版 / 商店版的回调方式
 * 社区版（如 0.10.3）走 completion；商店版 1.8.0+ 优先走 query.onCompletion
 * @param {object} query
 * @param {function} completion
 * @param {object} payload
 */
function finish(query, completion, payload) {
  if (query && typeof query.onCompletion === "function") {
    query.onCompletion(payload);
  } else if (typeof completion === "function") {
    completion(payload);
  }
}

/**
 * 生成请求 ID（UUID v4 形态）
 * @returns {string}
 */
function createRequestId() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0;
    var v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * 读取配置项，带默认值兜底
 * @param {string} key
 * @param {string} fallback
 * @returns {string}
 */
function readOption(key, fallback) {
  try {
    if (typeof $option !== "undefined" && $option && $option[key] != null) {
      return String($option[key]).trim();
    }
  } catch (e) {
    // 忽略配置读取异常
  }
  return fallback || "";
}

/**
 * 构建鉴权请求头
 * @returns {{ok:boolean, header?:object, error?:object}}
 */
function buildAuthHeader() {
  var authMode = readOption("authMode", "apiKey");
  var header = {
    "Content-Type": "application/json",
    "X-Api-Resource-Id": RESOURCE_ID,
    "X-Api-Request-Id": createRequestId(),
  };

  if (authMode === "appKey") {
    var appId = readOption("appId", "");
    var accessKey = readOption("accessKey", "");
    if (!appId || !accessKey) {
      return {
        ok: false,
        error: {
          type: "secretKey",
          message: "旧版鉴权需同时填写 App ID 与 Access Key",
        },
      };
    }
    header["X-Api-App-Key"] = appId;
    header["X-Api-Access-Key"] = accessKey;
    return { ok: true, header: header };
  }

  var apiKey = readOption("apiKey", "");
  if (!apiKey) {
    return {
      ok: false,
      error: {
        type: "secretKey",
        message: "请先在插件设置中填写 API Key",
      },
    };
  }
  header["X-Api-Key"] = apiKey;
  return { ok: true, header: header };
}

/**
 * 构建术语配置 corpus
 * @returns {object|undefined}
 */
function buildCorpus() {
  var corpus = {};
  var hasCorpus = false;

  var glossaryRaw = readOption("glossary", "");
  if (glossaryRaw) {
    try {
      var glossaryList = JSON.parse(glossaryRaw);
      if (glossaryList && typeof glossaryList === "object" && !Array.isArray(glossaryList)) {
        corpus.glossary_list = glossaryList;
        hasCorpus = true;
      } else {
        throw new Error("术语词典必须是 JSON 对象");
      }
    } catch (e) {
      throw new Error("术语词典 JSON 解析失败：" + (e.message || e));
    }
  }

  var tableId = readOption("glossaryTableId", "");
  if (tableId) {
    corpus.glossary_table_id = tableId;
    hasCorpus = true;
  }

  var tableName = readOption("glossaryTableName", "");
  if (tableName) {
    corpus.glossary_table_name = tableName;
    hasCorpus = true;
  }

  return hasCorpus ? corpus : undefined;
}

/**
 * 将原文按换行拆成段落，并按接口限制分批（每批最多 16 条）
 * @param {string} text
 * @returns {string[][]}
 */
function splitTextBatches(text) {
  var paragraphs = String(text || "").split("\n");
  if (paragraphs.length === 0) {
    paragraphs = [""];
  }

  var batches = [];
  for (var i = 0; i < paragraphs.length; i += MAX_BATCH_SIZE) {
    batches.push(paragraphs.slice(i, i + MAX_BATCH_SIZE));
  }
  return batches;
}

/**
 * 发起单次翻译请求
 * @param {object} header
 * @param {object} body
 * @param {object} query
 * @param {function} handler
 */
function requestTranslate(header, body, query, handler) {
  var requestOptions = {
    method: "POST",
    url: API_URL,
    header: header,
    body: body,
    handler: handler,
  };

  // 透传取消信号，支持用户中断翻译
  if (query && query.cancelSignal) {
    requestOptions.cancelSignal = query.cancelSignal;
  }

  $http.request(requestOptions);
}

/**
 * 支持的语言列表
 * @returns {string[]}
 */
function supportLanguages() {
  return lang.supportLanguages;
}

/**
 * 自定义超时（秒）
 * @returns {number}
 */
function pluginTimeoutInterval() {
  return 60;
}

/**
 * 偏好设置中的验证按钮
 * @param {function} completion
 */
function pluginValidate(completion) {
  var auth = buildAuthHeader();
  if (!auth.ok) {
    completion({
      result: false,
      error: auth.error,
    });
    return;
  }

  var body = {
    source_language: "zh",
    target_language: "en",
    text_list: ["测试"],
  };

  $http.request({
    method: "POST",
    url: API_URL,
    header: auth.header,
    body: body,
    handler: function (resp) {
      if (resp.error) {
        completion({
          result: false,
          error: {
            type: "network",
            message: "网络请求失败：" + (resp.error.message || String(resp.error)),
            troubleshootingLink:
              "https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation?lang=zh",
          },
        });
        return;
      }

      var data = resp.data || {};
      if (data.code !== SUCCESS_CODE) {
        completion({
          result: false,
          error: {
            type: "api",
            message:
              "鉴权或接口校验失败：" +
              (data.message || "未知错误") +
              "（code=" +
              data.code +
              "）",
            troubleshootingLink:
              "https://docs.volcengine.com/docs/doubao-voice/machine-translation-large-model-api-access-documentation?lang=zh",
          },
        });
        return;
      }

      completion({ result: true });
    },
  });
}

/**
 * 执行翻译
 * @param {object} query
 * @param {function} completion
 */
function translate(query, completion) {
  var auth = buildAuthHeader();
  if (!auth.ok) {
    finish(query, completion, { error: auth.error });
    return;
  }

  var sourceBob = query.from === "auto" ? query.detectFrom : query.from;
  var targetBob = query.to === "auto" ? query.detectTo : query.to;

  var sourceLang = lang.toVolcLang(sourceBob);
  var targetLang = lang.toVolcLang(targetBob);

  if (!targetLang) {
    finish(query, completion, {
      error: {
        type: "unsupportLanguage",
        message: "不支持的目标语言：" + targetBob,
      },
    });
    return;
  }

  // 源语言为 auto 或映射失败时交给接口自动检测
  var useAutoDetect = query.from === "auto" || !sourceLang;

  var corpus;
  try {
    corpus = buildCorpus();
  } catch (e) {
    finish(query, completion, {
      error: {
        type: "param",
        message: e.message || String(e),
      },
    });
    return;
  }

  var batches = splitTextBatches(query.text);
  var translatedParagraphs = [];
  var detectedSourceLang = sourceBob;
  var batchIndex = 0;

  function translateNextBatch() {
    if (batchIndex >= batches.length) {
      finish(query, completion, {
        result: {
          from: detectedSourceLang,
          to: targetBob,
          toParagraphs: translatedParagraphs,
          raw: {
            provider: "volc.speech.mt",
            batches: batches.length,
          },
        },
      });
      return;
    }

    var textList = batches[batchIndex];
    // 每批使用新的 Request-Id，便于排查
    var header = {};
    for (var key in auth.header) {
      if (Object.prototype.hasOwnProperty.call(auth.header, key)) {
        header[key] = auth.header[key];
      }
    }
    header["X-Api-Request-Id"] = createRequestId();

    var body = {
      target_language: targetLang,
      text_list: textList,
    };
    if (!useAutoDetect && sourceLang) {
      body.source_language = sourceLang;
    }
    if (corpus) {
      body.corpus = corpus;
    }

    requestTranslate(header, body, query, function (resp) {
      if (resp.error) {
        finish(query, completion, {
          error: {
            type: "network",
            message: "网络请求失败：" + (resp.error.message || String(resp.error)),
          },
        });
        return;
      }

      var statusCode =
        resp.response && resp.response.statusCode != null
          ? resp.response.statusCode
          : 0;
      if (statusCode && statusCode !== 200) {
        finish(query, completion, {
          error: {
            type: "api",
            message: "HTTP 状态码异常：" + statusCode,
          },
        });
        return;
      }

      var data = resp.data || {};
      if (data.code !== SUCCESS_CODE) {
        finish(query, completion, {
          error: {
            type: "api",
            message:
              (data.message || "翻译失败") +
              "（code=" +
              (data.code != null ? data.code : "unknown") +
              "）",
          },
        });
        return;
      }

      var list =
        data.data && data.data.translation_list
          ? data.data.translation_list
          : [];
      if (!list.length) {
        finish(query, completion, {
          error: {
            type: "api",
            message: "返回结果为空",
          },
        });
        return;
      }

      for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        translatedParagraphs.push(
          item.translation != null ? String(item.translation) : ""
        );
        if (item.detected_source_language) {
          detectedSourceLang = lang.toBobLang(
            item.detected_source_language,
            detectedSourceLang
          );
        }
      }

      batchIndex += 1;
      translateNextBatch();
    });
  }

  translateNextBatch();
}

// Bob 沙箱与 Node 测试均可加载
if (typeof module !== "undefined") {
  module.exports = {
    supportLanguages: supportLanguages,
    translate: translate,
    pluginTimeoutInterval: pluginTimeoutInterval,
    pluginValidate: pluginValidate,
  };
}
