/**
 * 语言脚本检测模块
 * 根据文本使用的文字脚本判断源语言，并给出默认目标语言
 *
 * 关键点：日语和韩语文本中也会出现汉字（日语汉字 / 韩语汉字词），
 * 因此必须先检测假名和谚文，再检测汉字，
 * 否则含汉字的日语/韩语句子会被误判为中文。
 */

// 假名：平假名、片假名、片假名语音扩展、半角片假名
const KANA_REGEX = /[\u3040-\u309f\u30a0-\u30ff\u31f0-\u31ff\uff66-\uff9f]/;
// 谚文：音节、字母、兼容字母及扩展
const HANGUL_REGEX = /[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\ud7b0-\ud7ff]/;
// 汉字：基本区、扩展 A、兼容汉字
const HAN_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/;

/**
 * 根据文字脚本检测源语言
 * @param {string} text 要检测的文本
 * @returns {"ja"|"ko"|"zh"|"other"} 检测到的源语言
 */
export function detectSourceLanguage(text) {
  if (!text) {
    return "other";
  }

  // 先判假名和谚文：它们是日语/韩语独有的脚本，
  // 出现即可确定源语言，不受句中汉字影响
  if (KANA_REGEX.test(text)) {
    return "ja";
  }
  if (HANGUL_REGEX.test(text)) {
    return "ko";
  }
  if (HAN_REGEX.test(text)) {
    return "zh";
  }
  return "other";
}

/**
 * 给出默认目标语言：中文译为英文，其余语言译为中文
 * @param {string} text 要翻译的文本
 * @returns {"en"|"zh"} 默认目标语言代码
 */
export function detectDefaultTargetLang(text) {
  return detectSourceLanguage(text) === "zh" ? "en" : "zh";
}
