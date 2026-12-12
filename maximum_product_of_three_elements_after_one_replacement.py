# You are given an integer array nums.
# You must replace exactly one element in the array with any integer value in the range [-105, 105] (inclusive).
# After performing this single replacement, determine the maximum possible product of any three elements at distinct indices from the modified array.
# Return an integer denoting the maximum product achievable.
from typing import List


class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        nums = [abs(num) for num in nums]
        nums.sort()
        return 100000 * nums[-1] * nums[-2]
