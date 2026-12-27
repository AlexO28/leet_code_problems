# You are given an array nums of positive integers and a positive integer k.
# A subset of nums is beautiful if it does not contain two integers with an absolute difference equal to k.
# Return the number of non-empty beautiful subsets of the array nums.
# A subset of nums is an array that can be obtained by deleting some (possibly none) elements from nums. Two subsets are different if and only if the chosen indices to delete are different.
from typing import List
from collections import Counter


class Solution:
    def beautifulSubsets(self, nums: List[int], k: int) -> int:
        self.res = -1
        self.counter = Counter()
        self.nums = nums
        self._search(0, k)
        return self.res

    def _search(self, i, k):
        if i >= len(self.nums):
            self.res += 1
        else:
            self._search(i + 1, k)
            if (self.counter[self.nums[i] + k] == 0) and (self.counter[self.nums[i] - k] == 0):
                self.counter[self.nums[i]] += 1
                self._search(i + 1, k)
                self.counter[self.nums[i]] -= 1
