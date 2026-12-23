<script setup lang="ts">
import type { ISyllable } from '@/common/types';
import Syllable from '@/components/Syllable.vue'
import { onMounted, ref, type Ref } from 'vue';
import { generateQuiz, type IQuizElement } from '@/common/quiz';
import type { Romaji } from '@/common/options';
import { next, seil, start, stats } from '@/common/stats';
import Chart from '@/components/Chart.vue';

const quiz: Ref<IQuizElement[]> = ref(generateQuiz());
const currentFocus: Ref<number> = ref(0);
const syllablesRef: Ref<any[]> = ref([]);

function isAtEnd(): boolean {
    return currentFocus.value >= quiz.value.length;
}

function passFocus(): void {
    currentFocus.value++;

    if (isAtEnd()) {
        seil();
        reGenerate();
    } else {
        next();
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
            v-for="(symbol, index) in quiz"
            ref="syllablesRef"
            v-bind:quiz-element="symbol"
            v-bind:is-first="index == 1"
            v-bind:key="index"
            v-on:on-completed="passFocus"
        />
    </div>
    <Chart class="chart"/>
    <div v-for="stat in stats">
        {{ stat }}
    </div>
</template>

<style scoped>
.typearea {
    display: flex;
    flex-direction: row;
    justify-content: center;
}

.chart {
    height: 300px;
}
</style>
