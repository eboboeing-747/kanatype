<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { selection, lengths, isTyping, renderRomaji } from '@/common/options.ts';

const emit = defineEmits(['onSelection']);

function onSelection(length: number) {
    if (isTyping.value) { return; }
    selection.value = length;
    emit('onSelection');
}
</script>

<template>
    <div class="options">
        <div class="romaji">
            <p>render romaji</p>
            <input
                type="checkbox"
                v-on:change="renderRomaji = !renderRomaji"
            >
        </div>
        <div class="length">
            <button
                v-for="length in lengths"
                v-bind:class="length == selection ? 'active' : 'inactive'"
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