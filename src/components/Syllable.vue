<script setup lang="ts">
import { ref, type Ref } from 'vue';
import type { ISyllable } from '@/common/types';
import Inscription from '@/components/Inscription.vue';
import { syllablesBase } from '@/common/quiz';

const emit = defineEmits(['onCompleted']);

const props = defineProps<{
    spelling: string,
}>();

const syllable: ISyllable =
    syllablesBase.find(e => e.spelling == props.spelling)!;

let status: Ref<string> = ref('empty');

const inscriptionRef: Ref<InstanceType<typeof Inscription> | null> = ref(null);

function focus(): void {
    if (inscriptionRef.value)
        inscriptionRef.value.focus();
}

defineExpose({ focus });
</script>

<template>
    <div class="syllable">
        <Inscription
            ref="inscriptionRef"
            class="letter"
            v-bind:spelling="syllable.spelling"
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
@import '@/assets/base.css'
</style>
