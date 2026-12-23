export const stats: number[][] = [];
let currentStat: number[] = [];
let clock: number = 0;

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
    currentStat = [];
}