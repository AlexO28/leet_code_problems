/*
You are given two integer arrays, nums and cost, of the same size, and an integer k.
You can divide nums into subarrays. The cost of the ith subarray consisting of elements nums[l..r] is:
(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r]).
Note that i represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.
Return the minimum total cost possible from any valid division.
*/
function minimumCost(nums: number[], cost: number[], k: number): number {
    const n: number = nums.length + 1;
    const preN: number[] = new Array<number>(n).fill(0);
    const preC: number[] = new Array<number>(n).fill(0);
    for (let i: number = 0; i < nums.length; ++i) {
        const ii: number = i + 1;
        preN[ii] = preN[i] + nums[i];
        preC[ii] = preC[i] + cost[i];
    };
    const dp: number[] = new Array<number>(n).fill(Number.MAX_SAFE_INTEGER / 4);
    dp[0] = 0;
    for (let r: number = 1; r <= nums.length; ++r) {
        for (let l: number = 0; l < r; ++l) {
            dp[r] = Math.min(dp[r], dp[l] + preN[r] * (preC[r] - preC[l]) + k * (preC[nums.length] - preC[l]));
        };
    };
    return dp[nums.length];
};
