<script setup lang="ts">
import { type Romaji } from '@/common/quiz';
import Syllable from './Syllable.vue';
import { symbolSelection } from '@/common/options.ts';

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
const height = table.length / width;

function at(row: number, col: number): number {
    return width * (row - 1) + col - 1;
}

let isAllToggled: boolean = true;
function toggleAll(): void {
    isAllToggled = !isAllToggled;
    for (const key in symbolSelection.value)
        symbolSelection.value[key as Romaji] = isAllToggled;
}

function toggleCol(col: number): void {
    for (let i = 0; i <= height; i++) {
        const key: Romaji | null = table[at(i, col)];
        if (!key) continue;
        symbolSelection.value[key] = !symbolSelection.value[key];
    }
}

function toggleRow(row: number): void {
    const start = at(row, 1);
    for (let i: number = start; i < start + width; i++) {
        const key: Romaji | null = table[i];
        if (!key) continue;
        symbolSelection.value[key] = !symbolSelection.value[key];
    }
}

function toggle(row: number, col: number): void {
    const key: Romaji = table[at(row, col)]!;
    symbolSelection.value[key] = !symbolSelection.value[key];
}
</script>

<template>
    <table>
        <thead>
            <tr>
                <th><input type="checkbox" v-on:change="toggleAll"></th>
                <th><input type="checkbox" v-on:change="toggleCol(1)"></th>
                <th><input type="checkbox" v-on:change="toggleCol(2)"></th>
                <th><input type="checkbox" v-on:change="toggleCol(3)"></th>
                <th><input type="checkbox" v-on:change="toggleCol(4)"></th>
                <th><input type="checkbox" v-on:change="toggleCol(5)"></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="row in Math.round(table.length / width)">
                <th><input type="checkbox" v-on:change="toggleRow(row)"></th>
                <td
                    v-for="col in width"
                >
                    <button
                        class="selectable"
                        v-bind:class="symbolSelection[table[at(row, col)]!] ? 'active': 'inactive'"
                        v-on:click="toggle(row, col)"
                        v-if="table[at(row, col)] != null"
                    >
                        <Syllable
                            v-bind:romaji="table[at(row, col)]!"
                        />
                    </button>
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

.active {
    border-color: green;
}

.inactive {
    border-color: red;
}

.selectable {
    border-width: 2px;
    border-radius: 8px;
    border-style: solid;
    background-color: transparent;
}
</style>
