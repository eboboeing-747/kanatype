import { type Ref, ref } from "vue";

export type Kana = 'hiragana' | 'katakana';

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

export type ISymbolSelection<T> = {
    [key in Romaji]: {
        hiragana: T,
        katakana: T,
    }
}

export interface IOptions {
    length: Ref<number>;
    romaji: Ref<boolean>;
    symbols: Ref<ISymbolSelection<boolean>>;
}

export const lengths: number[] = [10, 15, 20, 30, 50];
export const isTyping: Ref<boolean> = ref(false);

// export let lengthSelection: Ref<number> = ref(length[0]);
// export let renderRomaji: Ref<boolean> = ref(true);
// export const symbolSelection: Ref<{ [key in Romaji]: boolean }> = ref({
//     'a':  true, 'i':   true, 'u':   true, 'e':  true, 'o':  true,
//     'ka': true, 'ki':  true, 'ku':  true, 'ke': true, 'ko': true,
//     'sa': true, 'shi': true, 'su':  true, 'se': true, 'so': true,
//     'ta': true, 'chi': true, 'tsu': true, 'te': true, 'to': true,
//     'na': true, 'ni':  true, 'nu':  true, 'ne': true, 'no': true,
//     'ha': true, 'hi':  true, 'fu':  true, 'he': true, 'ho': true,
//     'ma': true, 'mi':  true, 'mu':  true, 'me': true, 'mo': true,
//     'ya': true,              'yu':  true,             'yo': true,
//     'ra': true, 'ri':  true, 'ru':  true, 're': true, 'ro': true,
//     'wa': true,                                       'wo': true,
//     'n' : true,
// });

export const options: IOptions = {
    length: ref(lengths[0]),
    romaji: ref(true),
    symbols: ref({
        'a':   { hiragana: true, katakana: false },
        'i':   { hiragana: true, katakana: false },
        'u':   { hiragana: true, katakana: false },
        'e':   { hiragana: true, katakana: false },
        'o':   { hiragana: true, katakana: false },
        'ka':  { hiragana: true, katakana: false },
        'ki':  { hiragana: true, katakana: false },
        'ku':  { hiragana: true, katakana: false },
        'ke':  { hiragana: true, katakana: false },
        'ko':  { hiragana: true, katakana: false },
        'sa':  { hiragana: true, katakana: false },
        'shi': { hiragana: true, katakana: false },
        'su':  { hiragana: true, katakana: false },
        'se':  { hiragana: true, katakana: false },
        'so':  { hiragana: true, katakana: false },
        'ta':  { hiragana: true, katakana: false },
        'chi': { hiragana: true, katakana: false },
        'tsu': { hiragana: true, katakana: false },
        'te':  { hiragana: true, katakana: false },
        'to':  { hiragana: true, katakana: false },
        'na':  { hiragana: true, katakana: false },
        'ni':  { hiragana: true, katakana: false },
        'nu':  { hiragana: true, katakana: false },
        'ne':  { hiragana: true, katakana: false },
        'no':  { hiragana: true, katakana: false },
        'ha':  { hiragana: true, katakana: false },
        'hi':  { hiragana: true, katakana: false },
        'fu':  { hiragana: true, katakana: false },
        'he':  { hiragana: true, katakana: false },
        'ho':  { hiragana: true, katakana: false },
        'ma':  { hiragana: true, katakana: false },
        'mi':  { hiragana: true, katakana: false },
        'mu':  { hiragana: true, katakana: false },
        'me':  { hiragana: true, katakana: false },
        'mo':  { hiragana: true, katakana: false },
        'ya':  { hiragana: true, katakana: false },
        'yu':  { hiragana: true, katakana: false },
        'yo':  { hiragana: true, katakana: false },
        'ra':  { hiragana: true, katakana: false },
        'ri':  { hiragana: true, katakana: false },
        'ru':  { hiragana: true, katakana: false },
        're':  { hiragana: true, katakana: false },
        'ro':  { hiragana: true, katakana: false },
        'wa':  { hiragana: true, katakana: false },
        'wo':  { hiragana: true, katakana: false },
        'n':   { hiragana: true, katakana: false },
    }),
};