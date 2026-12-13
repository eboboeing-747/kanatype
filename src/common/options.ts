import { type Ref, ref } from "vue";

export const lengths: number[] = [10, 15, 20, 30, 50];
export const isTyping: Ref<boolean> = ref(false);

export let selection: Ref<number> = ref(lengths[0]);
export let renderRomaji: Ref<boolean> = ref(true);