<script setup lang="ts">
import { onMounted, ref, useTemplateRef, type Ref } from 'vue';
import { lengths, isTyping, options, } from '@/common/options.ts';
import Palette from './Palette.vue';

const palette = useTemplateRef('palette');

const emit = defineEmits(['onSelection']);

function onSelection(length: number) {
    if (isTyping.value) { return; }
    options.length.value = length;
    emit('onSelection');
}
</script>

<template>
    <div class="options">
        <div class="palette">
           <button v-on:click="palette!.show()">
               character palette
           </button>
           <Palette ref="palette" />
        </div>
        <div class="romaji">
            <p>render romaji</p>
            <input
                type="checkbox"
                v-on:change="options.romaji.value = !options.romaji.value"
            >
        </div>
        <div class="length">
            <button
                v-for="length in lengths"
                v-bind:class="length == options.length.value ? 'active' : 'inactive'"
                v-on:click="onSelection(length)"
            >
                {{ length }}
            </button>
        </div>
    </div>
</template>

<style scoped>
@import '@/assets/base.css';

.options {
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
}

.palette {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.romaji {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.length {
    display: flex;
    align-items: center;
}

button {
    border-radius: 8px;
    margin: 4px;
    padding: 2px 4px;
    cursor: pointer;
}

.inactive {
    border: none;
    background-color: transparent;
    color: var(--inactive);
}

.inactive:hover {
    color: var(--active);
    background-color: var(--inactive);
}

.active {
    font-weight: bold;
    background-color: var(--active);
}
</style>