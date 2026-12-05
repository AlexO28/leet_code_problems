import { MaxPriorityQueue, PriorityQueue } from '@datastructures-js/priority-queue';


function findCrossingTime(n: number, k: number, time: number[][]): number {
    time.sort((a, b) => (a[0] + a[2]) - (b[0] + b[2]));    
    let cur: number = 0;
    const waitInLeft: MaxPriorityQueue<number> = new MaxPriorityQueue<number>();
    const waitInRight: MaxPriorityQueue<number> = new MaxPriorityQueue<number>();
    const workInLeft: PriorityQueue<[number, number]> = new PriorityQueue<[number, number]>((a, b) => a[0] - b[0]);
    const workInRight: PriorityQueue<[number, number]> = new PriorityQueue<[number, number]>((a, b) => a[0] - b[0]);
    for (let i: number = 0; i < k; i++) {
        waitInLeft.enqueue(i);
    };
    while (true) {
        while (!workInLeft.isEmpty()) {
            const [t, i] = workInLeft.front()!;
            if (t > cur) {
                break;
            };
            workInLeft.dequeue();
            waitInLeft.enqueue(i);
        };
        while (!workInRight.isEmpty()) {
            const [t, i] = workInRight.front()!;
            if (t > cur) {
                break;
            };
            workInRight.dequeue();
            waitInRight.enqueue(i);
        };
        const leftToGo: boolean = n > 0 && !waitInLeft.isEmpty();
        const rightToGo: boolean = !waitInRight.isEmpty();
        if (!leftToGo && !rightToGo) {
            let nxt: number = Infinity;
            if (!workInLeft.isEmpty()) {
                nxt = Math.min(nxt, workInLeft.front()![0]);
            };
            if (!workInRight.isEmpty()) {
                nxt = Math.min(nxt, workInRight.front()![0]);
            };
            cur = nxt;
            continue;
        };
        if (rightToGo) {
            const i: number = waitInRight.dequeue();
            cur += time[i][2];
            if (n === 0 && waitInRight.isEmpty() && workInRight.isEmpty()) {
                return cur;
            };
            workInLeft.enqueue([cur + time[i][3], i]);
        } else {
            const i: number = waitInLeft.dequeue();
            cur += time[i][0];
            n -= 1;
            workInRight.enqueue([cur + time[i][1], i]);
        };
    };
};
