/*
You are given two 0-indexed integer arrays nums1 and nums2 of equal length n and a positive integer k. You must choose a subsequence of indices from nums1 of length k.
For chosen indices i0, i1, ..., ik - 1, your score is defined as:
The sum of the selected elements from nums1 multiplied with the minimum of the selected elements from nums2.
It can defined simply as: (nums1[i0] + nums1[i1] +...+ nums1[ik - 1]) * min(nums2[i0] , nums2[i1], ... ,nums2[ik - 1]).
Return the maximum possible score.
A subsequence of indices of an array is a set that can be derived from the set {0, 1, ..., n-1} by deleting some or no elements.
*/
import { Heap, MinHeap, MaxHeap } from '@datastructures-js/heap';


function maxScore(nums1: number[], nums2: number[], k: number): number {
    const nums: [number, number][] = nums2
       .map((val, i) => [val, nums1[i]] as [number, number])
       .sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    const q = new MinHeap<number>();
    let res: number = 0;
    let s: number = 0;
    for (let [a, b] of nums) {
        s += b;
        q.insert(b);
        if (q.size() == k) {
            res = Math.max(res, s * a);
            s -= q.pop();
        };
    };
    return res;    
};
