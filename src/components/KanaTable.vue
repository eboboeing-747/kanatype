<script setup lang="ts">
import type { ISyllable } from '@/common/types';

const width = 5;
const props = defineProps<{
    table: ISyllable[],
}>();
</script>

<template>
    <table>
        <tr>
            <th></th>
            <th></th>
            <th></th>
            <th></th>
            <th></th>
            <th></th>
        </tr>
        <tr
            v-for="row in table.length / width"
        >
            <th></th>
            <td
                v-for="col in width"
            >
                {{ table[ width * (row - 1) + col - 1 ].symbol }}
            </td>
        </tr>
    </table>
</template>

<style scoped>
table {
    height: auto;
    table-layout: auto;
}
</style>