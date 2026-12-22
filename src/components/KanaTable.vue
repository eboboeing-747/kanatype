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

function isRowSelected(row: number): string {
    const start: number = at(row, 1);
    for (let i: number = start; i < start + width; i++) {
        const key: Romaji | null = table[i];
        if (!key) continue;
        if (symbolSelection.value[key]) return 'active';
    }

    return 'inactive';
}

function isColSelected(col: number): string {
    for (let i: number = 1; i <= height; i++) {
        const key: Romaji | null = table[at(i, col)];
        if (!key) continue;
        if (symbolSelection.value[key]) return 'active';
    }

    return 'inactive';
}

function isSelected(row: number, col: number): string | null {
    const key: Romaji | null = table[at(row, col)];
    if (!key) return null;
    return symbolSelection.value[key] ? 'active' : 'inactive';
}
</script>

<template>
    <table>
        <thead>
            <tr>
                <th scope="col">
                    <button
                        class="col-select"
                        v-on:click="toggleAll"
                    ></button>
                </th>
                <th scope="col" v-for="col in width">
                    <button
                        :class="isColSelected(col)"
                        class="col-select"
                        v-on:click="toggleCol(col)"
                    ></button>
                </th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="row in height">
                <th scope="row">
                    <button
                        :class="isRowSelected(row)"
                        class="row-select"
                        v-on:click="toggleRow(row)"
                    ></button>
                </th>

                <td
                    v-for="col in width"
                >
                    <button
                        class="selectable"
                        v-bind:class="isSelected(row, col)"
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
    height: 1px; /* makes select buttons width and height props work */
}

.col-select {
    height: 25px;
    width: 100%;
}

.row-select {
    height: 100%;
    width: 25px;
}

th {
    height: 1px;
}

tr {
    height: 100%;
}

.active {
    border-color: green;
}

.inactive {
    border-color: red;
}

button, .selectable {
    border-width: 2px;
    border-radius: 8px;
    border-style: solid;
    background-color: transparent;
}
</style>
