// @ts-nocheck
import '../src/text-analyzer';

describe('Text Analyzer UI', () => {
    let textInput: HTMLTextAreaElement;
    let charCountEl: HTMLElement;
    let wordCountEl: HTMLElement;

    beforeEach(() => {
        document.body.innerHTML = `
            <textarea id="text-input"></textarea>
            <p id="char-count"></p>
            <p id="word-count"></p>
            <button id="analyze-btn"></button>
            <p id="char-count-no-spaces"></p>
            <p id="sentence-count"></p>
            <p id="paragraph-count"></p>
            <p id="avg-word-length"></p>
            <p id="avg-sentence-length"></p>
            <p id="unique-word-count"></p>
            <ol id="top-keywords"></ol>
        `;
        textInput = document.getElementById('text-input') as HTMLTextAreaElement;
        charCountEl = document.getElementById('char-count')!;
        wordCountEl = document.getElementById('word-count')!;

        // Manually trigger DOMContentLoaded since Jest doesn't do it automatically
        document.dispatchEvent(new Event('DOMContentLoaded'));
    });

    it('should update character count on input', () => {
        textInput.value = 'hello';
        textInput.dispatchEvent(new Event('input'));
        expect(charCountEl.textContent).toBe('5');
    });

    it('should update word count on input', () => {
        textInput.value = 'hello world';
        textInput.dispatchEvent(new Event('input'));
        expect(wordCountEl.textContent).toBe('2');
    });

    it('should update character count to 0 for empty input', () => {
        textInput.value = '';
        textInput.dispatchEvent(new Event('input'));
        expect(charCountEl.textContent).toBe('0');
    });

    it('should update word count to 0 for empty input', () => {
        textInput.value = '';
        textInput.dispatchEvent(new Event('input'));
        expect(wordCountEl.textContent).toBe('0');
    });
});