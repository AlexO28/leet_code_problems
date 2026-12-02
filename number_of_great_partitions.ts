/*
You are given an array nums consisting of positive integers and an integer k.
Partition the array into two ordered groups such that each element is in exactly one group. A partition is called great if the sum of elements of each group is greater than or equal to k.
Return the number of distinct great partitions. Since the answer may be too large, return it modulo 109 + 7.
Two partitions are considered distinct if some element nums[i] is in different groups in the two partitions.
*/
function countPartitions(nums: number[], k: number): number {
    let summa: number = 0;
    for (const num of nums) {
        summa += num;
    };
    if (summa < k * 2) {
        return 0;
    };
    const f: number[][] = Array.from({ length: nums.length + 1 }, () => new Array<number>(k).fill(0));
    f[0][0] = 1;
    let res: number = 1;
    for (let i: number = 1; i < f.length; ++i) {
        res = res * 2 % 1000000007;
        for (let j: number = 0; j < k; ++j) {
            f[i][j] = f[i - 1][j];
            const delta: number = j - nums[i - 1];
            if (delta >= 0) {
                f[i][j] = (f[i][j] + f[i - 1][delta]) % 1000000007;
            };
        };
    };
    summa = 0;
    for (const elem of f[nums.length]) {
        summa += elem;
    }    
    return (((res - 2 * summa) % 1000000007) + 1000000007) % 1000000007;
};
