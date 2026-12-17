# You are given an integer array nums.
# A subarray is arithmetic if the difference between consecutive elements in the subarray is constant.
# You can replace at most one element in nums with any integer. Then, you select an arithmetic subarray from nums.
# Return an integer denoting the maximum length of the arithmetic subarray you can select.
from typing import List


class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        d = [0] * len(nums)
        for i in range(1, len(nums)):
            d[i] = nums[i] - nums[i - 1]
        f = [2] * len(nums)
        g = [2] * len(nums)
        f[0] = 1
        g[len(nums) - 1] = 1
        for i in range(2, len(nums)):
            if d[i] == d[i - 1]:
                f[i] = f[i - 1] + 1
        for i in range(len(nums) - 3, -1, -1):
            if d[i + 1] == d[i + 2]:
                g[i] = g[i + 1] + 1
        res = 3
        for i in range(len(nums)):
            res = max(res, f[i], g[i])
            if i > 0:
                res = max(res, f[i - 1] + 1)
            if i + 1 < len(nums):
                res = max(res, g[i + 1] + 1)
            if 0 < i < len(nums) - 1:
                diff = nums[i + 1] - nums[i - 1]
                if diff % 2 == 0:
                    diff //= 2
                    k = 3
                    if i > 1 and diff == d[i - 1]:
                        k += f[i - 1] - 1
                    if i < len(nums) - 2 and diff == d[i + 2]:
                        k += g[i + 1] - 1
                    res = max(res, k)
        return res
