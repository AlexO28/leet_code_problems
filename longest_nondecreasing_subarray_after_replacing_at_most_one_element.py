# You are given an integer array nums.
# You are allowed to replace at most one element in the array with any other integer value of your choice.
# Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.
# An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).
from typing import List


class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = [1] * len(nums)
        right = [1] * len(nums)
        for i in range(1, len(nums)):
            if nums[i] >= nums[i - 1]:
                left[i] = left[i - 1] + 1
        for i in range(len(nums) - 2, -1, -1):
            if nums[i] <= nums[i + 1]:
                right[i] = right[i + 1] + 1
        res = max(left)
        for i in range(len(nums)):
            iprev = i - 1
            inext = i + 1
            a = 0 if iprev < 0 else left[iprev]
            b = 0 if inext >= len(nums) else right[inext]
            if (iprev >= 0) and (inext < len(nums)) and (nums[iprev] > nums[inext]):
                res = max(res, a + 1, b + 1)
            else:
                res = max(res, a + b + 1)
        return res
