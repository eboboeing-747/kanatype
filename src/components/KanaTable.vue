<script setup lang="ts">
import { type Romaji } from '@/common/quiz';
import Syllable from './Syllable.vue';

const table: (Romaji | null)[] = [
    'a',   'i',   'u',   'e',   'o',
    'ka',  'ki',  'ku',  'ke',  'ko',
    'sa',  'shi', 'su',  'se',  'so',
    'ta',  'chi', 'tsu', 'te',  'to',
    'na',  'ni',  'nu',  'ne',  'no',
    'ha',  'hi',  'fu',  'he',  'ho',
    'ma',  'mi',  'mu',  'me',  'mo',
    'ya',  null,  'yu',  null,  'yo',
    'ra',  'ri',  'ru',  're',  'ro',
    'wa',  null,  null,  null,  'wo',
    'n',   null,  null,  null,  null,
];
Object.freeze(table);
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
            <tr v-for="row in Math.round(table.length / width)">
                <th></th>
                <td
                    v-for="col in width"
                >
                    <Syllable
                        v-bind:romaji="table[map(row, col)]!"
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
