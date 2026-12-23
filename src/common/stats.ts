import type { ComposeOption, LegendComponentOption, TitleComponentOption, TooltipComponentOption } from "echarts";
import type { LineSeriesOption } from "echarts/charts";
import { ref } from "vue";
import type { Ref } from "vue";

export const stats: number[][] = [];
let currentStat: number[] = [];
let clock: number = 0;

type EChartOption = ComposeOption<
    TitleComponentOption |
    TooltipComponentOption |
    LegendComponentOption |
    LineSeriesOption>

function range(len: number): number[] {
    return Array.from(Array(len).keys()).map(key => key + 1);
}

export const option: Ref<EChartOption> = ref({
    title: {
        text: 'typing stats'
    },
    tooltip: {},
    legend: {
        data: ['sales']
    },
    xAxis: {
        data: range(15),
    },
    yAxis: {},
    series: [
        {
            name: 'symbol over time',
            type: 'line',
            data: getStats(),
            smooth: true,
        }
    ]
});

function record(): number {
    return performance.now() - clock;
}

export function start() {
    clock = performance.now();
}

export function next() {
    currentStat.push(record());
    clock = performance.now();
}

export function seil() {
    currentStat.push(record());
    stats.push(currentStat);
    (option.value.series as {data: any}[])[0].data = currentStat;
    (option.value.xAxis as {data: any}).data = range(currentStat.length);
    currentStat = [];
}

export type Stats = number[];

export function getStats(): Stats {
    return stats[stats.length];
}