<script setup lang="ts">
import Typearea from '@/components/Typearea.vue';
import Options from './components/Options.vue';
import { ref, type Ref } from 'vue';
import Chart from '@/components/Chart.vue';

/*
 * why is there this iter?
 * vue will not create new instances of components (Syllables)
 * when passFocus is called, because it keeps same v-bind:key
 * and due to how vue handles component updates it will not
 * re-generate
 * the purpose of this iter is to make typearea re-instantiate
 * and re-generate quiz array
*/
const iter: Ref<number> = ref(0);
</script>

<template>
    <div class="spacer"></div>
    <Options v-on:on-selection="iter++"/>
    <Typearea ref="typearea" :key="iter" v-on:on-completed="iter++"/>
    <Chart class="chart"/>
</template>

<style scoped>
.spacer {
    height: 10vh;
}

.chart {
    width: 100%;
}
</style>
