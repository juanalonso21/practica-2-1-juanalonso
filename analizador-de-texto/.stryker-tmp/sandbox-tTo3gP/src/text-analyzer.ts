// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { analyzeText } from './analyzer.js'; // Al importar este archivo lo hago con js ya que cuando se transpila ayuda a detectarlo

document.addEventListener(stryMutAct_9fa48("103") ? "" : (stryCov_9fa48("103"), 'DOMContentLoaded'), () => {
  if (stryMutAct_9fa48("104")) {
    {}
  } else {
    stryCov_9fa48("104");
    const textInput = document.getElementById('text-input') as HTMLTextAreaElement;
    const analyzeBtn = document.getElementById('analyze-btn') as HTMLButtonElement;
    const charCountEl = document.getElementById(stryMutAct_9fa48("105") ? "" : (stryCov_9fa48("105"), 'char-count'))!;
    const charCountNoSpacesEl = document.getElementById(stryMutAct_9fa48("106") ? "" : (stryCov_9fa48("106"), 'char-count-no-spaces'))!;
    const wordCountEl = document.getElementById(stryMutAct_9fa48("107") ? "" : (stryCov_9fa48("107"), 'word-count'))!;
    const sentenceCountEl = document.getElementById(stryMutAct_9fa48("108") ? "" : (stryCov_9fa48("108"), 'sentence-count'))!;
    const paragraphCountEl = document.getElementById(stryMutAct_9fa48("109") ? "" : (stryCov_9fa48("109"), 'paragraph-count'))!;
    const avgWordLengthEl = document.getElementById(stryMutAct_9fa48("110") ? "" : (stryCov_9fa48("110"), 'avg-word-length'))!;
    const avgSentenceLengthEl = document.getElementById(stryMutAct_9fa48("111") ? "" : (stryCov_9fa48("111"), 'avg-sentence-length'))!;
    const uniqueWordCountEl = document.getElementById(stryMutAct_9fa48("112") ? "" : (stryCov_9fa48("112"), 'unique-word-count'))!;
    const topKeywordsEl = document.getElementById(stryMutAct_9fa48("113") ? "" : (stryCov_9fa48("113"), 'top-keywords'))!;
    textInput.addEventListener(stryMutAct_9fa48("114") ? "" : (stryCov_9fa48("114"), 'input'), () => {
      if (stryMutAct_9fa48("115")) {
        {}
      } else {
        stryCov_9fa48("115");
        const text = textInput.value;
        charCountEl.textContent = text.length.toString();
        wordCountEl.textContent = stryMutAct_9fa48("117") ? text.split(/\s+/).filter(Boolean).length.toString() : stryMutAct_9fa48("116") ? text.trim().split(/\s+/).length.toString() : (stryCov_9fa48("116", "117"), text.trim().split(stryMutAct_9fa48("119") ? /\S+/ : stryMutAct_9fa48("118") ? /\s/ : (stryCov_9fa48("118", "119"), /\s+/)).filter(Boolean).length.toString());
      }
    });
    analyzeBtn.addEventListener(stryMutAct_9fa48("120") ? "" : (stryCov_9fa48("120"), 'click'), () => {
      if (stryMutAct_9fa48("121")) {
        {}
      } else {
        stryCov_9fa48("121");
        const text = textInput.value;
        const stats = analyzeText(text);
        charCountNoSpacesEl.textContent = stats.characterCountNoSpaces.toString();
        sentenceCountEl.textContent = stats.sentenceCount.toString();
        paragraphCountEl.textContent = stats.paragraphCount.toString();
        avgWordLengthEl.textContent = stats.averageWordLength.toFixed(2);
        avgSentenceLengthEl.textContent = stats.averageSentenceLength.toFixed(2);
        uniqueWordCountEl.textContent = stats.uniqueWordCount.toString();
        topKeywordsEl.innerHTML = stryMutAct_9fa48("122") ? "Stryker was here!" : (stryCov_9fa48("122"), '');
        stats.topKeywords.forEach(keyword => {
          if (stryMutAct_9fa48("123")) {
            {}
          } else {
            stryCov_9fa48("123");
            const li = document.createElement(stryMutAct_9fa48("124") ? "" : (stryCov_9fa48("124"), 'li'));
            li.textContent = keyword;
            topKeywordsEl.appendChild(li);
          }
        });
      }
    });
  }
});