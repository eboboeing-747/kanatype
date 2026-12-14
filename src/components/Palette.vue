<script setup lang="ts">
import { ref, type Ref } from 'vue';

import { type ISyllable } from "@/common/types.ts";
import KanaTable from './KanaTable.vue';
const syllablesBase: ISyllable[] = [
    { spelling: 'a', symbol: 'あ' },
    { spelling: 'i', symbol: 'い' },
    { spelling: 'u', symbol: 'う' },
    { spelling: 'e', symbol: 'え' },
    { spelling: 'o', symbol: 'お' },
    { spelling: 'ka', symbol: 'か' },
    { spelling: 'ki', symbol: 'き' },
    { spelling: 'ku', symbol: 'く' },
    { spelling: 'ke', symbol: 'け' },
    { spelling: 'ko', symbol: 'こ' },
    { spelling: 'sa', symbol: 'さ' },
    { spelling: 'shi', symbol: 'し' },
    { spelling: 'su', symbol: 'す' },
    { spelling: 'se', symbol: 'せ' },
    { spelling: 'so', symbol: 'そ' },
    { spelling: 'ta', symbol: 'た' },
    { spelling: 'chi', symbol: 'ち' },
    { spelling: 'tsu', symbol: 'つ' },
    { spelling: 'te', symbol: 'て' },
    { spelling: 'to', symbol: 'と' },
    { spelling: 'na', symbol: 'な' },
    { spelling: 'ni', symbol: 'に' },
    { spelling: 'nu', symbol: 'ぬ' },
    { spelling: 'ne', symbol: 'ね' },
    { spelling: 'no', symbol: 'の' },
    { spelling: 'ha', symbol: 'は' },
    { spelling: 'hi', symbol: 'ひ' },
    { spelling: 'fu', symbol: 'ふ' },
    { spelling: 'he', symbol: 'へ' },
    { spelling: 'ho', symbol: 'ほ' },
    { spelling: 'ma', symbol: 'ま' },
    { spelling: 'mi', symbol: 'み' },
    { spelling: 'mu', symbol: 'む' },
    { spelling: 'me', symbol: 'め' },
    { spelling: 'mo', symbol: 'も' },
    { spelling: 'ya', symbol: 'や' },
    { spelling: ' ', symbol: 'や' },
    { spelling: 'yu', symbol: 'ゆ' },
    { spelling: '', symbol: '' },
    { spelling: 'yo', symbol: 'よ' },
    { spelling: 'ra', symbol: 'ら' },
    { spelling: 'ri', symbol: 'り' },
    { spelling: 'ru', symbol: 'る' },
    { spelling: 're', symbol: 'れ' },
    { spelling: 'ro', symbol: 'ろ' },
    { spelling: 'wa', symbol: 'わ' },
    { spelling: '', symbol: '' },
    { spelling: '', symbol: '' },
    { spelling: '', symbol: '' },
    { spelling: 'wo', symbol: 'を' },
    { spelling: 'n', symbol: 'ん' },
    { spelling: '', symbol: '' },
    { spelling: '', symbol: '' },
    { spelling: '', symbol: '' },
    { spelling: '', symbol: '' },
];

const isVisible: Ref<boolean> = ref(true); // TODO: set to false

function onClickOutside(e: MouseEvent) {
    const body = document.getElementById('body');
    if (!body?.contains(e.target as Node)) isVisible.value = false;
}

function show() {
    isVisible.value = true;
}

defineExpose({ show });
</script>

<template>
    <div
        class="background"
        v-on:click="onClickOutside"
        v-if="isVisible"
    >
        <div class="body" id="body">
            <KanaTable v-bind:table="syllablesBase" />
        </div>
    </div>
</template>

<style scoped>
@import '@/assets/base.css';

.background {
    width: 100vw;
    height: 100vh;
    background-color: #00000088;
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    justify-content: center;
}

.body {
    /* display: flex; */
    top: 10%;
    position: relative;
    /* width: 80%; */
    /* height: 50%; */
    background-color: var(--background);
}
</style>