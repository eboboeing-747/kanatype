import { type Ref, ref } from "vue";
import type { Romaji } from "./quiz";

export const length: number[] = [10, 15, 20, 30, 50];
export const isTyping: Ref<boolean> = ref(false);

export let lengthSelection: Ref<number> = ref(length[0]);
export let renderRomaji: Ref<boolean> = ref(true);
export const symbolSelection: Ref<{ [key in Romaji]: boolean }> = ref({
    'a':  true, 'i':   true, 'u':   true, 'e':  true, 'o':  true,
    'ka': true, 'ki':  true, 'ku':  true, 'ke': true, 'ko': true,
    'sa': true, 'shi': true, 'su':  true, 'se': true, 'so': true,
    'ta': true, 'chi': true, 'tsu': true, 'te': true, 'to': true,
    'na': true, 'ni':  true, 'nu':  true, 'ne': true, 'no': true,
    'ha': true, 'hi':  true, 'fu':  true, 'he': true, 'ho': true,
    'ma': true, 'mi':  true, 'mu':  true, 'me': true, 'mo': true,
    'ya': true,              'yu':  true,             'yo': true,
    'ra': true, 'ri':  true, 'ru':  true, 're': true, 'ro': true,
    'wa': true,                                       'wo': true,
    'n' : true,
});