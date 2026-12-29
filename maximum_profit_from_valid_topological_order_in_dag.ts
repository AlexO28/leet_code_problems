/*
You are given a Directed Acyclic Graph (DAG) with n nodes labeled from 0 to n - 1, represented by a 2D array edges, where edges[i] = [ui, vi] indicates a directed edge from node ui to vi. Each node has an associated score given in an array score, where score[i] represents the score of node i.
You must process the nodes in a valid topological order. Each node is assigned a 1-based position in the processing order.
The profit is calculated by summing up the product of each node's score and its position in the ordering.
Return the maximum possible profit achievable with an optimal topological order.
A topological order of a DAG is a linear ordering of its nodes such that for every directed edge u → v, node u comes before v in the ordering.
*/
function maxProfit(n: number, edges: number[][], score: number[]): number {
    const need: number[] = new Array<number>(n).fill(0);
    const nn: number = 1 << n;
    const dp: number[] = new Array<number>(nn).fill(-1);
    dp[0] = 0;
    for (const [u, v] of edges) {
        need[v] |= 1 << u;
    };
    for (let mask: number = 0; mask < nn; ++mask) {
        if (dp[mask] >= 0) {
            const pos: number = bitCount32(mask) + 1;
            for (let i: number = 0; i < n; ++i) {
                if (mask >> i & 1) {
                    continue;
                };
                if ((mask & need[i]) === need[i]) {
                    const newMask: number = mask | 1 << i;
                    dp[newMask] = Math.max(dp[newMask], dp[mask] + score[i] * pos);
                };
            };
        };
    };
    return dp[nn - 1];    
};


function bitCount32(n: number): number {
    n = n - ((n >>> 1) & 0x55555555);
    n = (n & 0x33333333) + ((n >>> 2) & 0x33333333);
    return (((n + (n >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
};
