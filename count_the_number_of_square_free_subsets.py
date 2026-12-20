# You are given a positive integer 0-indexed array nums.
# A subset of the array nums is square-free if the product of its elements is a square-free integer.
# A square-free integer is an integer that is divisible by no square number other than 1.
# Return the number of square-free non-empty subsets of the array nums. Since the answer may be too large, return it modulo 109 + 7.
# A non-empty subset of nums is an array that can be obtained by deleting some (possibly none but not all) elements from nums. Two subsets are different if and only if the chosen indices to delete are different.
from typing import List
from collections import Counter


class Solution:
    def squareFreeSubsets(self, nums: List[int]) -> int:
        PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
        cnt = Counter(nums)
        nn = 1 << len(PRIMES)
        f = [0] * nn
        f[0] = pow(2, cnt[1])
        for x in range(2, 31):
            if cnt[x] == 0 or x % 4 == 0 or x % 9 == 0 or x % 25 == 0:
                continue
            mask = 0
            for i, p in enumerate(PRIMES):
                if x % p == 0:
                    mask |= 1 << i
            for state in range(nn - 1, 0, -1):
                if state & mask == mask:
                    f[state] = (f[state] + cnt[x] * f[state ^ mask]) % 1000000007
        return (sum(v for v in f) - 1) % 1000000007
