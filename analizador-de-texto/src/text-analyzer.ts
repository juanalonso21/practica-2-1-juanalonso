import { analyzeText } from './analyzer.js'; // Al importar este archivo lo hago con js ya que cuando se transpila ayuda a detectarlo

document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input') as HTMLTextAreaElement;
    const analyzeBtn = document.getElementById('analyze-btn') as HTMLButtonElement;

    const charCountEl = document.getElementById('char-count')!;
    const charCountNoSpacesEl = document.getElementById('char-count-no-spaces')!;
    const wordCountEl = document.getElementById('word-count')!;
    const sentenceCountEl = document.getElementById('sentence-count')!;
    const paragraphCountEl = document.getElementById('paragraph-count')!;
    const avgWordLengthEl = document.getElementById('avg-word-length')!;
    const avgSentenceLengthEl = document.getElementById('avg-sentence-length')!;
    const uniqueWordCountEl = document.getElementById('unique-word-count')!;
    const topKeywordsEl = document.getElementById('top-keywords')!;

    textInput.addEventListener('input', () => {
        const text = textInput.value;
        charCountEl.textContent = text.length.toString();
        wordCountEl.textContent = text.trim().split(/\s+/).filter(Boolean).length.toString();
    });

    analyzeBtn.addEventListener('click', () => {
        const text = textInput.value;
        const stats = analyzeText(text);

        charCountNoSpacesEl.textContent = stats.characterCountNoSpaces.toString();
        sentenceCountEl.textContent = stats.sentenceCount.toString();
        paragraphCountEl.textContent = stats.paragraphCount.toString();
        avgWordLengthEl.textContent = stats.averageWordLength.toFixed(2);
        avgSentenceLengthEl.textContent = stats.averageSentenceLength.toFixed(2);
        uniqueWordCountEl.textContent = stats.uniqueWordCount.toString();

        topKeywordsEl.innerHTML = '';
        stats.topKeywords.forEach(keyword => {
            const li = document.createElement('li');
            li.textContent = keyword;
            topKeywordsEl.appendChild(li);
        });
    });
});
