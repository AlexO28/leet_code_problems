/*
There is a computer that can run an unlimited number of tasks at the same time. You are given a 2D integer array tasks where tasks[i] = [starti, endi, durationi] indicates that the ith task should run for a total of durationi seconds (not necessarily continuous) within the inclusive time range [starti, endi].
You may turn on the computer only when it needs to run a task. You can also turn it off if it is idle.
Return the minimum time during which the computer should be turned on to complete all tasks.
*/
function findMinimumTime(tasks: number[][]): number {
    tasks.sort((a, b) => a[1] - b[1]);
    const vis: number[] = Array(2010).fill(0);
    let res: number = 0;
    for (let [start, end, duration] of tasks) {
        for (let i: number = start; i <= end; ++i) {
            duration -= vis[i];
        }
        for (let i: number = end; i >= start && duration > 0; --i) {
            if (vis[i] === 0) {
                --duration;
                vis[i] = 1
                ++res;
            }
        }
    }
    return res;
};
