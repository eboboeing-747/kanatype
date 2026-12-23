<script setup lang="ts">
import { ref, type Ref } from 'vue';
import KanaTable from './KanaTable.vue';
import { options } from '@/common/options.ts';

const isVisible: Ref<boolean> = ref(false); // TODO: set to false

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
            <KanaTable class="table" :kana="'hiragana'"/>
            <KanaTable class="table" :kana="'katakana'"/>
        </div>
    </div>
</template>

<style scoped>
@import '@/assets/base.css';

.background {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    width: 100vw;
    height: 100vh;
    justify-content: center;
    align-items: center;
    background-color: #00000088;
}

.body {
    display: flex;
    position: relative;
    height: max-content;
    background-color: var(--background);
    border-radius: 8px;
}

.table {
    margin: 10px;
}
</style>
