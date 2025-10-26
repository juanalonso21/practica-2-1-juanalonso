// @ts-nocheck
import { analyzeText, getWordFrequency, getTopKeywords } from '../src/analyzer';

describe('Text Analyzer', () => {
    describe('analyzeText', () => {
        it('should return correct stats for a simple text', () => {
            const text = 'Hola mundo. Hola de nuevo.';
            const stats = analyzeText(text);
            expect(stats.characterCount).toBe(26);
            expect(stats.characterCountNoSpaces).toBe(22);
            expect(stats.wordCount).toBe(5);
            expect(stats.sentenceCount).toBe(2);
            expect(stats.averageWordLength).toBeCloseTo(4);
            expect(stats.averageSentenceLength).toBeCloseTo(2.5);
            expect(stats.uniqueWordCount).toBe(3);
            expect(stats.topKeywords).toEqual(['hola', 'mundo', 'nuevo']);
        });

        it('should handle empty text', () => {
            const text = '';
            const stats = analyzeText(text);
            expect(stats.characterCount).toBe(0);
            expect(stats.characterCountNoSpaces).toBe(0);
            expect(stats.wordCount).toBe(0);
            expect(stats.sentenceCount).toBe(0);
            expect(stats.paragraphCount).toBe(0);
            expect(stats.averageWordLength).toBe(0);
            expect(stats.averageSentenceLength).toBe(0);
            expect(stats.uniqueWordCount).toBe(0);
            expect(stats.topKeywords).toEqual([]);
        });

        it('should handle text with only spaces', () => {
            const text = '   ';
            const stats = analyzeText(text);
            expect(stats.characterCount).toBe(3);
            expect(stats.characterCountNoSpaces).toBe(0);
            expect(stats.wordCount).toBe(0);
            expect(stats.sentenceCount).toBe(0);
            expect(stats.paragraphCount).toBe(0);
            expect(stats.averageWordLength).toBe(0);
            expect(stats.averageSentenceLength).toBe(0);
            expect(stats.uniqueWordCount).toBe(0);
            expect(stats.topKeywords).toEqual([]);
        });

        it('should handle complex punctuation', () => {
            const text = 'hola-mundo! ¿qué tal?';
            const stats = analyzeText(text);
            expect(stats.wordCount).toBe(3);
            expect(stats.sentenceCount).toBe(2);
        });

        it('should handle a more complex text', () => {
            const text = 'Esto es un texto de prueba.\n\nEste es el segundo parrafo. ¿Y el tercero?';
            const stats = analyzeText(text);
            expect(stats.characterCount).toBe(71);
            expect(stats.characterCountNoSpaces).toBe(57);
            expect(stats.wordCount).toBe(14);
            expect(stats.sentenceCount).toBe(3);
            expect(stats.paragraphCount).toBe(2);
            expect(stats.averageWordLength).toBeCloseTo(3.85, 2);
            expect(stats.averageSentenceLength).toBeCloseTo(4.67, 2);
            expect(stats.uniqueWordCount).toBe(6);
            expect(stats.topKeywords).toEqual(['esto', 'texto', 'prueba', 'segundo', 'parrafo']);
        });
    });

    describe('getWordFrequency', () => {
        it('should count word frequency correctly', () => {
            const text = 'Hola hola MUNDO mundo.';
            const frequency = getWordFrequency(text);
            expect(frequency.get('hola')).toBe(2);
            expect(frequency.get('mundo')).toBe(2);
        });

        it('should ignore stop words', () => {
            const text = 'el perro y el gato';
            const frequency = getWordFrequency(text);
            expect(frequency.has('el')).toBe(false);
            expect(frequency.has('y')).toBe(false);
            expect(frequency.get('perro')).toBe(1);
            expect(frequency.get('gato')).toBe(1);
        });
    });

    describe('getTopKeywords', () => {
        it('should return the top 5 keywords', () => {
            const frequency = new Map<string, number>([
                ['uno', 1], ['dos', 2], ['tres', 3], ['cuatro', 4], ['cinco', 5], ['seis', 6]
            ]);
            const topKeywords = getTopKeywords(frequency);
            expect(topKeywords).toEqual(['seis', 'cinco', 'cuatro', 'tres', 'dos']);
        });
    });
});
