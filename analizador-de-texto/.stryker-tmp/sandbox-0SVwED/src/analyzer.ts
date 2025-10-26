/**
 * @file Módulo para analizar estadísticas de un texto.
 */
// @ts-nocheck


/**
 * Define la estructura del objeto de resultados del análisis de texto.
 */function stryNS_9fa48() {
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
export interface TextStatistics {
  /** Total de caracteres (con espacios) */
  characterCount: number;
  /** Total de caracteres (sin espacios) */
  characterCountNoSpaces: number;
  /** Total de palabras */
  wordCount: number;
  /** Total de oraciones */
  sentenceCount: number;
  /** Total de párrafos */
  paragraphCount: number;
  /** Longitud media de las palabras */
  averageWordLength: number;
  /** Número medio de palabras por oración */
  averageSentenceLength: number;
  /** Un mapa con la frecuencia de cada palabra */
  wordFrequency: Map<string, number>;
  /** Las 5 palabras más comunes (excluyendo stop words) */
  topKeywords: string[];
  /** Número total de palabras únicas */
  uniqueWordCount: number;
}
const SPANISH_STOP_WORDS = stryMutAct_9fa48("0") ? [] : (stryCov_9fa48("0"), [stryMutAct_9fa48("1") ? "" : (stryCov_9fa48("1"), "de"), stryMutAct_9fa48("2") ? "" : (stryCov_9fa48("2"), "la"), stryMutAct_9fa48("3") ? "" : (stryCov_9fa48("3"), "que"), stryMutAct_9fa48("4") ? "" : (stryCov_9fa48("4"), "el"), stryMutAct_9fa48("5") ? "" : (stryCov_9fa48("5"), "en"), stryMutAct_9fa48("6") ? "" : (stryCov_9fa48("6"), "y"), stryMutAct_9fa48("7") ? "" : (stryCov_9fa48("7"), "a"), stryMutAct_9fa48("8") ? "" : (stryCov_9fa48("8"), "los"), stryMutAct_9fa48("9") ? "" : (stryCov_9fa48("9"), "del"), stryMutAct_9fa48("10") ? "" : (stryCov_9fa48("10"), "se"), stryMutAct_9fa48("11") ? "" : (stryCov_9fa48("11"), "las"), stryMutAct_9fa48("12") ? "" : (stryCov_9fa48("12"), "por"), stryMutAct_9fa48("13") ? "" : (stryCov_9fa48("13"), "un"), stryMutAct_9fa48("14") ? "" : (stryCov_9fa48("14"), "para"), stryMutAct_9fa48("15") ? "" : (stryCov_9fa48("15"), "con"), stryMutAct_9fa48("16") ? "" : (stryCov_9fa48("16"), "no"), stryMutAct_9fa48("17") ? "" : (stryCov_9fa48("17"), "una"), stryMutAct_9fa48("18") ? "" : (stryCov_9fa48("18"), "su"), stryMutAct_9fa48("19") ? "" : (stryCov_9fa48("19"), "al"), stryMutAct_9fa48("20") ? "" : (stryCov_9fa48("20"), "lo"), stryMutAct_9fa48("21") ? "" : (stryCov_9fa48("21"), "como"), stryMutAct_9fa48("22") ? "" : (stryCov_9fa48("22"), "más"), stryMutAct_9fa48("23") ? "" : (stryCov_9fa48("23"), "pero"), stryMutAct_9fa48("24") ? "" : (stryCov_9fa48("24"), "sus"), stryMutAct_9fa48("25") ? "" : (stryCov_9fa48("25"), "le"), stryMutAct_9fa48("26") ? "" : (stryCov_9fa48("26"), "ya"), stryMutAct_9fa48("27") ? "" : (stryCov_9fa48("27"), "o"), stryMutAct_9fa48("28") ? "" : (stryCov_9fa48("28"), "este"), stryMutAct_9fa48("29") ? "" : (stryCov_9fa48("29"), "ha"), stryMutAct_9fa48("30") ? "" : (stryCov_9fa48("30"), "me"), stryMutAct_9fa48("31") ? "" : (stryCov_9fa48("31"), "si"), stryMutAct_9fa48("32") ? "" : (stryCov_9fa48("32"), "sin"), stryMutAct_9fa48("33") ? "" : (stryCov_9fa48("33"), "sobre"), stryMutAct_9fa48("34") ? "" : (stryCov_9fa48("34"), "este"), stryMutAct_9fa48("35") ? "" : (stryCov_9fa48("35"), "entre"), stryMutAct_9fa48("36") ? "" : (stryCov_9fa48("36"), "cuando"), stryMutAct_9fa48("37") ? "" : (stryCov_9fa48("37"), "también"), stryMutAct_9fa48("38") ? "" : (stryCov_9fa48("38"), "era"), stryMutAct_9fa48("39") ? "" : (stryCov_9fa48("39"), "estaba")]);

/**
 * Analiza un texto y devuelve un objeto con estadísticas detalladas.
 * @param text El texto a analizar.
 * @returns Un objeto con las estadísticas del texto.
 */
export function analyzeText(text: string): TextStatistics {
  if (stryMutAct_9fa48("40")) {
    {}
  } else {
    stryCov_9fa48("40");
    const charactersWithSpaces = text.length;
    const charactersWithoutSpaces = text.replace(stryMutAct_9fa48("41") ? /\S/g : (stryCov_9fa48("41"), /\s/g), stryMutAct_9fa48("42") ? "Stryker was here!" : (stryCov_9fa48("42"), '')).length;
    const words = stryMutAct_9fa48("44") ? text.split(/[\s,;.:!?]+/).filter(Boolean) : stryMutAct_9fa48("43") ? text.trim().split(/[\s,;.:!?]+/) : (stryCov_9fa48("43", "44"), text.trim().split(stryMutAct_9fa48("47") ? /[\S,;.:!?]+/ : stryMutAct_9fa48("46") ? /[^\s,;.:!?]+/ : stryMutAct_9fa48("45") ? /[\s,;.:!?]/ : (stryCov_9fa48("45", "46", "47"), /[\s,;.:!?]+/)).filter(Boolean));
    const wordCount = (stryMutAct_9fa48("51") ? words.length <= 1 : stryMutAct_9fa48("50") ? words.length >= 1 : stryMutAct_9fa48("49") ? false : stryMutAct_9fa48("48") ? true : (stryCov_9fa48("48", "49", "50", "51"), words.length > 1)) ? words.length : 0;
    const sentences = stryMutAct_9fa48("53") ? text.split(/[.!?]+/).filter(Boolean) : stryMutAct_9fa48("52") ? text.trim().split(/[.!?]+/) : (stryCov_9fa48("52", "53"), text.trim().split(stryMutAct_9fa48("55") ? /[^.!?]+/ : stryMutAct_9fa48("54") ? /[.!?]/ : (stryCov_9fa48("54", "55"), /[.!?]+/)).filter(Boolean));
    const sentenceCount = (stryMutAct_9fa48("59") ? sentences.length <= 1 : stryMutAct_9fa48("58") ? sentences.length >= 1 : stryMutAct_9fa48("57") ? false : stryMutAct_9fa48("56") ? true : (stryCov_9fa48("56", "57", "58", "59"), sentences.length > 1)) ? sentences.length : 0;
    const paragraphs = stryMutAct_9fa48("60") ? text.split(/\n\n+/) : (stryCov_9fa48("60"), text.trim().split(stryMutAct_9fa48("61") ? /\n\n/ : (stryCov_9fa48("61"), /\n\n+/)));
    const paragraphCount = (stryMutAct_9fa48("65") ? paragraphs.length <= 1 : stryMutAct_9fa48("64") ? paragraphs.length >= 1 : stryMutAct_9fa48("63") ? false : stryMutAct_9fa48("62") ? true : (stryCov_9fa48("62", "63", "64", "65"), paragraphs.length > 1)) ? paragraphs.length : 0;
    const totalWordLength = words.reduce(stryMutAct_9fa48("66") ? () => undefined : (stryCov_9fa48("66"), (acc, word) => stryMutAct_9fa48("67") ? acc - word.length : (stryCov_9fa48("67"), acc + word.length)), 0);
    const averageWordLength = (stryMutAct_9fa48("71") ? wordCount <= 0 : stryMutAct_9fa48("70") ? wordCount >= 0 : stryMutAct_9fa48("69") ? false : stryMutAct_9fa48("68") ? true : (stryCov_9fa48("68", "69", "70", "71"), wordCount > 0)) ? stryMutAct_9fa48("72") ? totalWordLength * wordCount : (stryCov_9fa48("72"), totalWordLength / wordCount) : 0;
    const averageSentenceLength = (stryMutAct_9fa48("76") ? sentenceCount <= 0 : stryMutAct_9fa48("75") ? sentenceCount >= 0 : stryMutAct_9fa48("74") ? false : stryMutAct_9fa48("73") ? true : (stryCov_9fa48("73", "74", "75", "76"), sentenceCount > 0)) ? stryMutAct_9fa48("77") ? wordCount * sentenceCount : (stryCov_9fa48("77"), wordCount / sentenceCount) : 0;
    const wordFrequency = getWordFrequency(text);
    const topKeywords = getTopKeywords(wordFrequency);
    const uniqueWordCount = wordFrequency.size;
    return stryMutAct_9fa48("78") ? {} : (stryCov_9fa48("78"), {
      characterCount: charactersWithSpaces,
      characterCountNoSpaces: charactersWithoutSpaces,
      wordCount: wordCount,
      sentenceCount: sentenceCount,
      paragraphCount: paragraphCount,
      averageWordLength: averageWordLength,
      averageSentenceLength: averageSentenceLength,
      wordFrequency: wordFrequency,
      topKeywords: topKeywords,
      uniqueWordCount: uniqueWordCount
    });
  }
}

/**
 * Calcula la frecuencia de cada palabra en un texto.
 * @param text El texto a analizar.
 * @returns Un mapa con la frecuencia de cada palabra.
 */
export function getWordFrequency(text: string): Map<string, number> {
  if (stryMutAct_9fa48("79")) {
    {}
  } else {
    stryCov_9fa48("79");
    const words = stryMutAct_9fa48("82") ? text.toLowerCase().match(/\b\w+\b/g) && [] : stryMutAct_9fa48("81") ? false : stryMutAct_9fa48("80") ? true : (stryCov_9fa48("80", "81", "82"), (stryMutAct_9fa48("83") ? text.toUpperCase().match(/\b\w+\b/g) : (stryCov_9fa48("83"), text.toLowerCase().match(stryMutAct_9fa48("85") ? /\b\W+\b/g : stryMutAct_9fa48("84") ? /\b\w\b/g : (stryCov_9fa48("84", "85"), /\b\w+\b/g)))) || (stryMutAct_9fa48("86") ? ["Stryker was here"] : (stryCov_9fa48("86"), [])));
    const frequency = new Map<string, number>();
    for (const word of words) {
      if (stryMutAct_9fa48("87")) {
        {}
      } else {
        stryCov_9fa48("87");
        if (stryMutAct_9fa48("90") ? false : stryMutAct_9fa48("89") ? true : stryMutAct_9fa48("88") ? SPANISH_STOP_WORDS.includes(word) : (stryCov_9fa48("88", "89", "90"), !SPANISH_STOP_WORDS.includes(word))) {
          if (stryMutAct_9fa48("91")) {
            {}
          } else {
            stryCov_9fa48("91");
            frequency.set(word, stryMutAct_9fa48("92") ? (frequency.get(word) || 0) - 1 : (stryCov_9fa48("92"), (stryMutAct_9fa48("95") ? frequency.get(word) && 0 : stryMutAct_9fa48("94") ? false : stryMutAct_9fa48("93") ? true : (stryCov_9fa48("93", "94", "95"), frequency.get(word) || 0)) + 1));
          }
        }
      }
    }
    return frequency;
  }
}

/**
 * Obtiene las 5 palabras más comunes de un mapa de frecuencia.
 * @param frequency El mapa de frecuencia de palabras.
 * @returns Un array con las 5 palabras más comunes.
 */
export function getTopKeywords(frequency: Map<string, number>): string[] {
  if (stryMutAct_9fa48("96")) {
    {}
  } else {
    stryCov_9fa48("96");
    const sortedWords = stryMutAct_9fa48("97") ? [...frequency.entries()] : (stryCov_9fa48("97"), (stryMutAct_9fa48("98") ? [] : (stryCov_9fa48("98"), [...frequency.entries()])).sort(stryMutAct_9fa48("99") ? () => undefined : (stryCov_9fa48("99"), (a, b) => stryMutAct_9fa48("100") ? b[1] + a[1] : (stryCov_9fa48("100"), b[1] - a[1]))));
    return stryMutAct_9fa48("101") ? sortedWords.map(entry => entry[0]) : (stryCov_9fa48("101"), sortedWords.slice(0, 5).map(stryMutAct_9fa48("102") ? () => undefined : (stryCov_9fa48("102"), entry => entry[0])));
  }
}