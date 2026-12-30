# You are given a 0-indexed integer array nums.
# There exists an array arr of length nums.length, where arr[i] is the sum of |i - j| over all j such that nums[j] == nums[i] and j != i. If there is no such j, set arr[i] to be 0.
# Return the array arr.
from typing import List


class Solution:
    def distance(self, nums: List[int]) -> List[int]:
        num_dict = {}
        for i in range(len(nums)):
            if nums[i] in num_dict:
                num_dict[nums[i]].append(i)
            else:
                num_dict[nums[i]] = [i]
        res = [0] * len(nums)
        for idx in num_dict.values():
            left = 0
            right = sum(idx) - len(idx) * idx[0]
            for i in range(len(idx)):
                res[idx[i]] = left + right
                ii = i + 1
                if ii < len(idx):
                    delta = idx[ii] - idx[i]
                    left += delta * ii
                    right -= delta * (len(idx) - ii)
        return res
