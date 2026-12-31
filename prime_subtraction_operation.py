# You are given a 0-indexed integer array nums of length n.
# You can perform the following operation as many times as you want:
# Pick an index i that you haven’t picked before, and pick a prime p strictly less than nums[i], then subtract p from nums[i].
# Return true if you can make nums a strictly increasing array using the above operation and false otherwise.
# A strictly increasing array is an array whose each element is strictly greater than its preceding element.
from typing import List
from bisect import bisect_right


class Solution:
    def primeSubOperation(self, nums: List[int]) -> bool:
        primes = []
        for i in range(2, max(nums)):
            for j in primes:
                if i % j == 0:
                    break
            else:
                primes.append(i)
        for i in range(len(nums) - 2, -1, -1):
            if nums[i] >= nums[i + 1]:
                j = bisect_right(primes, nums[i] - nums[i + 1])
                if ((j == len(primes)) or (primes[j] >= nums[i])):
                    return False
                else:
                    nums[i] -= primes[j]
        return True
