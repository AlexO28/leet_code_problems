/*
There exists an undirected and initially unrooted tree with n nodes indexed from 0 to n - 1. You are given the integer n and a 2D integer array edges of length n - 1, where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the tree.
Each node has an associated price. You are given an integer array price, where price[i] is the price of the ith node.
The price sum of a given path is the sum of the prices of all nodes lying on that path.
The tree can be rooted at any node root of your choice. The incurred cost after choosing root is the difference between the maximum and minimum price sum amongst all paths starting at root.
Return the maximum possible cost amongst all possible root choices.
*/
function maxOutput(n: number, edges: number[][], price: number[]): number {
    const g: number[][] = Array.from({ length: n }, () => []);
    for (let edge of edges) {
        g[edge[0]].push(edge[1]);
        g[edge[1]].push(edge[0]);
    };
    const down: [number, number][] = Array.from({ length: n }, () => [0, 0]);
    let res: number = 0;
    const stack: [number, number, number][] = [[0, -1, 0]];
    while (stack.length > 0) {
        const [i, fa, state] = stack.pop();
        if (state == 0) {
            stack.push([i, fa, 1]);
            for (let j of g[i]) {
                if (j != fa) {
                    stack.push([j, i, 0]);
                };
            };
        } else {
            let a: number = price[i];
            let b: number = 0;
            for (let j of g[i]) {
                if (j != fa) {
                    const [c, d] = down[j];
                    res = Math.max(res, a + d, b + c);
                    a = Math.max(a, price[i] + c);
                    b = Math.max(b, price[i] + d);
                };
            };
            down[i] = [a, b];
        };
    };
    return res;
};
