<script setup lang="ts">
import { ref, type Ref } from 'vue';

import { type ISyllable } from "@/common/types.ts";
import KanaTable from './KanaTable.vue';
import { syllablesBase } from '@/common/quiz';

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
