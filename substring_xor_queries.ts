/*
You are given a binary string s, and a 2D integer array queries where queries[i] = [firsti, secondi].
For the ith query, find the shortest substring of s whose decimal value, val, yields secondi when bitwise XORed with firsti. In other words, val ^ firsti == secondi.
The answer to the ith query is the endpoints (0-indexed) of the substring [lefti, righti] or [-1, -1] if no such substring exists. If there are multiple answers, choose the one with the minimum lefti.
Return an array ans where ans[i] = [lefti, righti] is the answer to the ith query.
A substring is a contiguous non-empty sequence of characters within a string.
*/
function substringXorQueries(s: string, queries: number[][]): number[][] {
    const d: Map<number, [number, number]> = new Map<number, [number, number]>();
    for (let i: number = 0; i < s.length; ++i) {
        let x: number = 0;
        for (let j: number = 0; j < 32; ++j) {
            if (i + j >= s.length) {
                break;
            } else {
                x = (x << 1) | Number(s[i + j]);
                if (!d.has(x)) {
                    d.set(x, [i, i + j]);
                };
                if (x === 0) {
                    break;
                };
            };
        };
    };
    return queries.map(([first, second]) => d.get(first ^ second) ?? [-1, -1])
};
