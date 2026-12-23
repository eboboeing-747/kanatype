<script setup lang="ts">
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { LineChart } from "echarts/charts";
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from "echarts/components";
import VChart from "vue-echarts";
import { option } from "@/common/stats";

use([TitleComponent, TooltipComponent, LegendComponent, LineChart, CanvasRenderer, GridComponent]);

</script>

<template>
    <VChart :option="option" :autoresize="true" />
</template>

<style scoped>
</style>