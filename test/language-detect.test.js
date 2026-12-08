import { test } from "node:test";
import assert from "node:assert/strict";

import {
  detectSourceLanguage,
  detectDefaultTargetLang,
} from "../src/js/language-detect.js";

test("含汉字的日语句子识别为日语并译为中文（issue #2）", () => {
  const text = "チーム招待状を1通受信しました";
  assert.equal(detectSourceLanguage(text), "ja");
  assert.equal(detectDefaultTargetLang(text), "zh");
});

test("纯假名日语识别为日语", () => {
  assert.equal(detectSourceLanguage("ありがとう"), "ja");
  assert.equal(detectDefaultTargetLang("ありがとう"), "zh");
});

test("含汉字词的韩语句子识别为韩语并译为中文", () => {
  const text = "招待状을 받았습니다";
  assert.equal(detectSourceLanguage(text), "ko");
  assert.equal(detectDefaultTargetLang(text), "zh");
});

test("中文识别为中文并译为英文", () => {
  assert.equal(detectSourceLanguage("你好世界"), "zh");
  assert.equal(detectDefaultTargetLang("你好世界"), "en");
});

test("英文译为中文", () => {
  assert.equal(detectSourceLanguage("hello world"), "other");
  assert.equal(detectDefaultTargetLang("hello world"), "zh");
});

test("空文本按其他语言处理", () => {
  assert.equal(detectSourceLanguage(""), "other");
  assert.equal(detectDefaultTargetLang(""), "zh");
});
