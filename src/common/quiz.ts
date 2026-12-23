import { options } from "./options";
import type { ISymbolSelection, Kana, Romaji } from "./options";

export const syllablesBase: ISymbolSelection<string> = Object.freeze({
    'a':   { hiragana: 'あ', katakana: 'ア' },
    'i':   { hiragana: 'い', katakana: 'イ' },
    'u':   { hiragana: 'う', katakana: 'ウ' },
    'e':   { hiragana: 'え', katakana: 'エ' },
    'o':   { hiragana: 'お', katakana: 'オ' },
    'ka':  { hiragana: 'か', katakana: 'カ' },
    'ki':  { hiragana: 'き', katakana: 'キ' },
    'ku':  { hiragana: 'く', katakana: 'ク' },
    'ke':  { hiragana: 'け', katakana: 'ケ' },
    'ko':  { hiragana: 'こ', katakana: 'コ' },
    'sa':  { hiragana: 'さ', katakana: 'サ' },
    'shi': { hiragana: 'し', katakana: 'シ' },
    'su':  { hiragana: 'す', katakana: 'ス' },
    'se':  { hiragana: 'せ', katakana: 'セ' },
    'so':  { hiragana: 'そ', katakana: 'ソ' },
    'ta':  { hiragana: 'た', katakana: 'タ' },
    'chi': { hiragana: 'ち', katakana: 'チ' },
    'tsu': { hiragana: 'つ', katakana: 'ツ' },
    'te':  { hiragana: 'て', katakana: 'テ' },
    'to':  { hiragana: 'と', katakana: 'ト' },
    'na':  { hiragana: 'な', katakana: 'ナ' },
    'ni':  { hiragana: 'に', katakana: 'ニ' },
    'nu':  { hiragana: 'ぬ', katakana: 'ヌ' },
    'ne':  { hiragana: 'ね', katakana: 'ネ' },
    'no':  { hiragana: 'の', katakana: 'ノ' },
    'ha':  { hiragana: 'は', katakana: 'ハ' },
    'hi':  { hiragana: 'ひ', katakana: 'ヒ' },
    'fu':  { hiragana: 'ふ', katakana: 'フ' },
    'he':  { hiragana: 'へ', katakana: 'ヘ' },
    'ho':  { hiragana: 'ほ', katakana: 'ホ' },
    'ma':  { hiragana: 'ま', katakana: 'マ' },
    'mi':  { hiragana: 'み', katakana: 'ミ' },
    'mu':  { hiragana: 'む', katakana: 'ム' },
    'me':  { hiragana: 'め', katakana: 'メ' },
    'mo':  { hiragana: 'も', katakana: 'モ' },
    'ya':  { hiragana: 'や', katakana: 'ヤ' },
    'yu':  { hiragana: 'ゆ', katakana: 'ユ' },
    'yo':  { hiragana: 'よ', katakana: 'ヨ' },
    'ra':  { hiragana: 'ら', katakana: 'ラ' },
    'ri':  { hiragana: 'り', katakana: 'リ' },
    'ru':  { hiragana: 'る', katakana: 'ル' },
    're':  { hiragana: 'れ', katakana: 'レ' },
    'ro':  { hiragana: 'ろ', katakana: 'ロ' },
    'wa':  { hiragana: 'わ', katakana: 'ワ' },
    'wo':  { hiragana: 'を', katakana: 'ヲ' },
    'n':   { hiragana: 'ん', katakana: 'ン' },
});

export type IQuizElement = {
    key: Romaji,
    kana: Kana,
}

export function generateQuiz(): IQuizElement[] {
    const opts = options.symbols.value;

    const quiz: IQuizElement[] = [];
    const inlined: IQuizElement[] = [];

    for (const kana of ['hiragana', 'katakana'] as Kana[]) {
        for (const key in opts) {
            if (!opts[key as Romaji][kana]) continue;
            inlined.push({ key: key as Romaji, kana: kana});
        }
    }

    for (let i = 0; i < options.length.value; i++)
        quiz.push(inlined[Math.floor(Math.random() * inlined.length)]);

    Object.freeze(quiz);
    return quiz;
}
