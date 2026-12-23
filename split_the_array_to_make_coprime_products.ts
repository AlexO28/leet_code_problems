/*
You are given a 0-indexed integer array nums of length n.
A split at an index i where 0 <= i <= n - 2 is called valid if the product of the first i + 1 elements and the product of the remaining elements are coprime.
For example, if nums = [2, 3, 3], then a split at the index i = 0 is valid because 2 and 9 are coprime, while a split at the index i = 1 is not valid because 6 and 3 are not coprime. A split at the index i = 2 is not valid because i == n - 1.
Return the smallest index i at which the array can be split validly or -1 if there is no such split.
Two values val1 and val2 are coprime if gcd(val1, val2) == 1 where gcd(val1, val2) is the greatest common divisor of val1 and val2.
*/
function findValidSplit(nums: number[]): number {
    const first: Map<number, number> = new Map<number, number>();
    const last: number[] = new Array(nums.length).fill(null).map((_, i) => i);
    for (let i: number = 0; i < nums.length; ++i) {
        let j: number = 2;
        while (j <= Math.floor(nums[i] / j)) {
            if (nums[i] % j === 0) {
                if (first.has(j)) {
                    last[first.get(j)] = i;
                } else {
                    first.set(j, i);
                }
                while (nums[i] % j === 0) {
                    nums[i] = Math.floor(nums[i] / j);
                };
            };
            ++j;
        };
        if (nums[i] > 1) {
            if (first.has(nums[i])) {
                last[first.get(nums[i])] = i;
            } else {
                first.set(nums[i], i);
            };
        };
    };
    let maxVal: number = last[0];
    for (let i: number = 0; i < last.length; ++i) {
        if (maxVal < i) {
            return maxVal;
        } else {
            maxVal = Math.max(maxVal, last[i]);
        };
    };
    return -1;
};
