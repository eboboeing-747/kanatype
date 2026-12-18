import { lengthSelection, symbolSelection } from "./options";

export type Romaji =
    'a'  | 'i'   | 'u'   | 'e'  | 'o'  |
    'ka' | 'ki'  | 'ku'  | 'ke' | 'ko' |
    'sa' | 'shi' | 'su'  | 'se' | 'so' |
    'ta' | 'chi' | 'tsu' | 'te' | 'to' |
    'na' | 'ni'  | 'nu'  | 'ne' | 'no' |
    'ha' | 'hi'  | 'fu'  | 'he' | 'ho' |
    'ma' | 'mi'  | 'mu'  | 'me' | 'mo' |
    'ya' |         'yu'  |        'yo' |
    'ra' | 'ri'  | 'ru'  | 're' | 'ro' |
    'wa' |                        'wo' |
    'n';

export const syllablesBase: { [key in Romaji]: string } = Object.freeze({
    'a':  'あ', 'i':   'い', 'u':   'う', 'e':  'え', 'o':  'お',
    'ka': 'か', 'ki':  'き', 'ku':  'く', 'ke': 'け', 'ko': 'こ',
    'sa': 'さ', 'shi': 'し', 'su':  'す', 'se': 'せ', 'so': 'そ',
    'ta': 'た', 'chi': 'ち', 'tsu': 'つ', 'te': 'て', 'to': 'と',
    'na': 'な', 'ni':  'に', 'nu':  'ぬ', 'ne': 'ね', 'no': 'の',
    'ha': 'は', 'hi':  'ひ', 'fu':  'ふ', 'he': 'へ', 'ho': 'ほ',
    'ma': 'ま', 'mi':  'み', 'mu':  'む', 'me': 'め', 'mo': 'も',
    'ya': 'や',              'yu':  'ゆ',            'yo': 'よ',
    'ra': 'ら', 'ri': 'り',  'ru':  'る', 're': 'れ', 'ro': 'ろ',
    'wa': 'わ',                                      'wo': 'を',
    'n' : 'ん',
});

export function generateQuiz(): Romaji[] {
    let quiz: Romaji[] = [];
    const syllables: Romaji[] = (Object
        .keys(symbolSelection.value) as Romaji[])
        .filter(key => symbolSelection.value[key]) as Romaji[];

    for (let i: number = 0; i < lengthSelection.value; i++)
        quiz.push(syllables[Math.floor(Math.random() * syllables.length)]);

    return quiz;
}
