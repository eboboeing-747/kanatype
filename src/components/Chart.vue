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
    <div>
        <VChart class="chart" :option="option" :autoresize="true" />
    </div>
</template>

<style scoped>
div {
    display: flex;
    flex-direction: row;
    justify-content: center;
    height: 300px;
    width: 50%;
}

.chart {
    width: 60%;
}
</style>
