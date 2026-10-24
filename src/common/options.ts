import { type Ref, ref } from "vue";

export const lengths: number[] = [10, 15, 20, 30, 50];
export let selection: Ref<number> = ref(lengths[0]);
export const isTyping: Ref<boolean> = ref(false);