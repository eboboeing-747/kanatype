<script setup lang="ts">
import { ref, type Ref } from 'vue';
import type { ISyllable } from '@/common/types';
import Inscription from '@/components/Inscription.vue';
import { syllablesBase, type IQuizElement } from '@/common/quiz';

const emit = defineEmits(['onCompleted']);

const props = defineProps<{
    quizElement: IQuizElement,
    isFirst: boolean,
}>();

const syllable: ISyllable = {
    romaji: props.quizElement.key,
    symbol: syllablesBase[props.quizElement.key][props.quizElement.kana],
};

let status: Ref<string> = ref('empty');

const inscriptionRef: Ref<InstanceType<typeof Inscription> | null> = ref(null);

function focus(): void {
    if (inscriptionRef.value) inscriptionRef.value.focus();
}

defineExpose({ focus });
</script>

<template>
    <div class="syllable">
        <Inscription
            ref="inscriptionRef"
            class="letter"
            :spelling="syllable.romaji"
            :is-first="props.isFirst"
            v-on:on-completed="(style: string) => { status = style; emit('onCompleted') }"
        />
        <div
            class="symbol"
            v-bind:class="status"
        >
            {{ syllable.symbol }}
        </div>
    </div>
</template>

<style scoped>
.syllable {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.letter {
    font-size: 20px;
}

.symbol {
    display: flex;
    font-size: 40px;
    font-weight: bold;
}
</style>

<style>
@import '@/assets/base.css';
</style>
