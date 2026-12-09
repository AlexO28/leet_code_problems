/*
You are given an integer array nums and an integer k.
Split the array into some number of non-empty subarrays. The cost of a split is the sum of the importance value of each subarray in the split.
Let trimmed(subarray) be the version of the subarray where all numbers which appear only once are removed.
For example, trimmed([3,1,2,4,3,4]) = [3,4,3,4].
The importance value of a subarray is k + trimmed(subarray).length.
For example, if a subarray is [1,2,3,3,3,4,4], then trimmed([1,2,3,3,3,4,4]) = [3,3,3,4,4].The importance value of this subarray will be k + 5.
Return the minimum possible cost of a split of nums.
A subarray is a contiguous non-empty sequence of elements within an array.
*/
function minCost(nums: number[], k: number): number {
    const f: number[] = Array(nums.length + 1).fill(0);
    for (let i: number = nums.length - 1; i >= 0; --i) {
        const cnt: number[] = Array(nums.length).fill(0);
        let one: number = 0;
        let res: number = Infinity;
        for (let j: number = i; j < nums.length; ++j) {
            const x: number = ++cnt[nums[j]];
            if (x == 1) {
                ++one;
            } else if (x == 2) {
                --one;
            }
            res = Math.min(res, k + j - i + 1 - one + f[j + 1]);
        }
        f[i] = res;
    }
    return f[0];
};
