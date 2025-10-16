/**
 * @file Módulo para analizar estadísticas de un texto.
 */

/**
 * Define la estructura del objeto de resultados del análisis de texto.
 */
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

const SPANISH_STOP_WORDS = ["de", "la", "que", "el", "en", "y", "a", "los", "del", "se", "las", "por", "un", "para", "con", "no", "una", "su", "al", "lo", "como", "más", "pero", "sus", "le", "ya", "o", "este", "ha", "me", "si", "sin", "sobre", "este", "entre", "cuando", "también", "era", "estaba"];

/**
 * Analiza un texto y devuelve un objeto con estadísticas detalladas.
 * @param text El texto a analizar.
 * @returns Un objeto con las estadísticas del texto.
 */
export function analyzeText(text: string): TextStatistics {
    const charactersWithSpaces = text.length;
    const charactersWithoutSpaces = text.replace(/\s/g, '').length;
    const words = text.trim().split(/[\s,;.:!?]+/).filter(Boolean);
    const wordCount = words.length > 1 ? words.length : 0;
    const sentences = text.trim().split(/[.!?]+/).filter(Boolean);
    const sentenceCount = sentences.length > 1 ? sentences.length : 0;
    const paragraphs = text.trim().split(/\n\n+/);
    const paragraphCount = paragraphs.length > 1 ? paragraphs.length : 0;

    const totalWordLength = words.reduce((acc, word) => acc + word.length, 0);
    const averageWordLength = wordCount > 0 ? totalWordLength / wordCount : 0;

    const averageSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

    const wordFrequency = getWordFrequency(text);
    const topKeywords = getTopKeywords(wordFrequency);
    const uniqueWordCount = wordFrequency.size;

    return {
        characterCount: charactersWithSpaces,
        characterCountNoSpaces: charactersWithoutSpaces,
        wordCount: wordCount,
        sentenceCount: sentenceCount,
        paragraphCount: paragraphCount,
        averageWordLength: averageWordLength,
        averageSentenceLength: averageSentenceLength,
        wordFrequency: wordFrequency,
        topKeywords: topKeywords,
        uniqueWordCount: uniqueWordCount,
    };
}

/**
 * Calcula la frecuencia de cada palabra en un texto.
 * @param text El texto a analizar.
 * @returns Un mapa con la frecuencia de cada palabra.
 */
export function getWordFrequency(text: string): Map<string, number> {
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const frequency = new Map<string, number>();

    for (const word of words) {
        if (!SPANISH_STOP_WORDS.includes(word)) {
            frequency.set(word, (frequency.get(word) || 0) + 1);
        }
    }

    return frequency;
}

/**
 * Obtiene las 5 palabras más comunes de un mapa de frecuencia.
 * @param frequency El mapa de frecuencia de palabras.
 * @returns Un array con las 5 palabras más comunes.
 */
export function getTopKeywords(frequency: Map<string, number>): string[] {
    const sortedWords = [...frequency.entries()].sort((a, b) => b[1] - a[1]);
    return sortedWords.slice(0, 5).map(entry => entry[0]);
}
