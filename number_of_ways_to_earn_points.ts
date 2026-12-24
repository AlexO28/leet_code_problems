/*
There is a test that has n types of questions. You are given an integer target and a 0-indexed 2D integer array types where types[i] = [counti, marksi] indicates that there are counti questions of the ith type, and each one of them is worth marksi points.
Return the number of ways you can earn exactly target points in the exam. Since the answer may be too large, return it modulo 109 + 7.
Note that questions of the same type are indistinguishable.
For example, if there are 3 questions of the same type, then solving the 1st and 2nd questions is the same as solving the 1st and 3rd questions, or the 2nd and 3rd questions.
*/
function waysToReachTarget(target: number, types: number[][]): number {
    const f: number[][] = Array.from({ length: types.length + 1 }, () => Array(target + 1).fill(0));
    f[0][0] = 1;
    for (let i: number = 1; i <= types.length; ++i) {
        const [count, marks]: number[] = types[i - 1];
        for (let j: number = 0; j <= target; ++j) {
            for (let k: number = 0; k <= count; ++k) {
                if (j >= k * marks) {
                    f[i][j] = (f[i][j] + f[i - 1][j - k * marks]) % 1000000007;
                };
            };
        };
    };
    return f[types.length][target];
};
