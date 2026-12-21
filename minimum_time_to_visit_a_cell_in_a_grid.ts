/*
You are given a m x n matrix grid consisting of non-negative integers where grid[row][col] represents the minimum time required to be able to visit the cell (row, col), which means you can visit the cell (row, col) only when the time you visit it is greater than or equal to grid[row][col].
You are standing in the top-left cell of the matrix in the 0th second, and you must move to any adjacent cell in the four directions: up, down, left, and right. Each move you make takes 1 second.
Return the minimum time required in which you can visit the bottom-right cell of the matrix. If you cannot visit the bottom-right cell, then return -1.
*/
import { PriorityQueue } from '@datastructures-js/priority-queue';


function minimumTime(grid: number[][]): number {
    if (grid[0][1] > 1 && grid[1][0] > 1) {
        return -1;
    };
    const DIRS: number[] = [-1, 0, 1, 0, -1];
    const q: PriorityQueue<number[]> = new PriorityQueue<number[]>((a, b) => a[0] - b[0]);
    const dist: number[][] = Array.from({ length: grid.length }, () =>
        new Array(grid[0].length).fill(Number.POSITIVE_INFINITY),
    );
    dist[0][0] = 0;
    q.enqueue([0, 0, 0]);
    const m: number = grid.length - 1;
    const n: number = grid[0].length - 1;
    while (true) {
        const [t, i, j]: number[] = q.dequeue();
        if (i === m && j === n) {
            return t;
        }
        for (let k: number = 0; k < 4; ++k) {
            const [x, y]: [number, number] = [i + DIRS[k], j + DIRS[k + 1]];
            if (x < 0 || x >= grid.length || y < 0 || y >= grid[0].length) {
                continue;
            };
            let nt: number = t + 1;
            if (nt < grid[x][y]) {
                nt = grid[x][y] + ((grid[x][y] - nt) % 2);
            }
            if (nt < dist[x][y]) {
                dist[x][y] = nt;
                q.enqueue([nt, x, y]);
            }
        }
    } 
};
