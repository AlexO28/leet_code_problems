/*
You are given an array nums consisting of positive integers.
You are also given an integer array queries of size m. For the ith query, you want to make all of the elements of nums equal to queries[i]. You can perform the following operation on the array any number of times:
Increase or decrease an element of the array by 1.
Return an array answer of size m where answer[i] is the minimum number of operations to make all elements of nums equal to queries[i].
Note that after each query the array is reset to its original state.
*/
function minOperations(nums: number[], queries: number[]): number[] {
    nums.sort((a, b) => a - b);
    const s: number[] = new Array(nums.length + 1).fill(0);
    for (let i: number = 0; i < nums.length; ++i) {
        s[i + 1] = s[i] + nums[i];
    }
    const res: number[] = [];
    for (const x of queries) {
        const i: number = search(x + 1, nums);
        let t: number = s[nums.length] - s[i] - (nums.length - i) * x;
        const j: number = search(x, nums);
        t += x * j - s[j];
        res.push(t);
    }
    return res;
};


function search(x: number, nums: number[]): number {
    let left: number = 0;
    let right: number = nums.length;
    while (left < right) {
        const mid: number = (left + right) >> 1;
        if (nums[mid] >= x) {
            right = mid;
        } else {
            left = mid + 1;
        };
    };
    return left;
};
