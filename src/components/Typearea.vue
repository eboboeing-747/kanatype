<script setup lang="ts">
import type { ISyllable } from '@/common/types';
import Syllable from '@/components/Syllable.vue'
import { onMounted, ref, type Ref } from 'vue';
import { generateQuiz, type Romaji } from '@/common/quiz';

const syllables: Ref<Romaji[]> = ref(generateQuiz());
const currentFocus: Ref<number> = ref(0);
const syllablesRef: Ref<any[]> = ref([]);

function isAtEnd(): boolean {
    return currentFocus.value >= syllables.value.length;
}

function passFocus(): void {
    currentFocus.value++;

    if (isAtEnd()) {
        reGenerate();
    } else {
        syllablesRef.value[currentFocus.value].focus();
    }
}

const emit = defineEmits(['onCompleted'])

function reGenerate() {
    emit('onCompleted');
}

onMounted((): void => {
    syllablesRef.value[0].focus();
});
</script>

<template>
    <div class="typearea">
        <Syllable
            v-for="(romaji, index) in syllables"
            ref="syllablesRef"
            v-bind:romaji="romaji"
            v-bind:key="index"
            v-on:on-completed="passFocus"
        />
    </div>
</template>

<style scoped>
.typearea {
    display: flex;
    flex-direction: row;
    justify-content: center;
}
</style>
