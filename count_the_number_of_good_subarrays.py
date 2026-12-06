# Given an integer array nums and an integer k, return the number of good subarrays of nums.
# A subarray arr is good if there are at least k pairs of indices (i, j) such that i < j and arr[i] == arr[j].
# A subarray is a contiguous non-empty sequence of elements within an array.
from collections import Counter


class Solution:
    def countGood(self, nums: list[int], k: int) -> int:
        cnt = Counter()
        res = 0
        cur = 0
        i = 0
        for x in nums:
            cur += cnt[x]
            cnt[x] += 1
            while cur - cnt[nums[i]] + 1 >= k:
                cnt[nums[i]] -= 1
                cur -= cnt[nums[i]]
                i += 1
            if cur >= k:
                res += i + 1
        return res
