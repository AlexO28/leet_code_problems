/*
Given a 0-indexed integer array nums of size n containing all numbers from 1 to n, return the number of increasing quadruplets.
A quadruplet (i, j, k, l) is increasing if:
0 <= i < j < k < l < n, and
nums[i] < nums[k] < nums[j] < nums[l].
*/
function countQuadruplets(nums: number[]): number {
    const f: Int32Array[] = new Array(nums.length);
    for (let i: number = 0; i < nums.length; ++i) {
        f[i] = new Int32Array(nums.length);
    };
    for (let j: number = 1; j < nums.length - 2; ++j) {
        let cnt: number = 0;
        for (let l: number = j + 1; l < nums.length; ++l) {
            cnt += Number(nums[l] > nums[j]);
        };
        for (let k: number = j + 1; k < nums.length - 1; ++k) {
            if (nums[j] > nums[k]) {
                f[j][k] = cnt;
            } else {
                --cnt;
            };
        };
    };
    let res: number = 0;
    for (let k: number = 2; k < nums.length - 1; ++k) {
        let cnt: number = 0;
        for (let i: number = 0; i < k; ++i) {
            cnt += Number(nums[i] < nums[k]);
        };
        for (let j: number = k - 1; j > 0; --j) {
            if (nums[j] > nums[k]) {
                res += f[j][k] * cnt;
            } else {
                --cnt;
            }
        };
    };
    return res;
};
