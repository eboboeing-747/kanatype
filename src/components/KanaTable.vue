<script setup lang="ts">
import { syllablesBase } from '@/common/quiz';
import Syllable from './Syllable.vue';

const width: number = 5;

function map(row: number, col: number): number {
    return width * (row - 1) + col - 1;
}
</script>

<template>
    <table>
        <thead>
            <tr>
                <th></th>
                <th></th>
                <th></th>
                <th></th>
                <th></th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="row in Math.round(syllablesBase.length / width)">
                <th></th>
                <td
                    v-for="col in width"
                >
                    <Syllable
                        v-bind:spelling="syllablesBase[map(row, col)].spelling"
                    />
                </td>
            </tr>
        </tbody>
    </table>
</template>

<style scoped>
table {
    height: auto;
    table-layout: auto;
}
</style>
