# Given an array of positive integers nums, return the number of distinct prime factors in the product of the elements of nums.
# Note that:
# A number greater than 1 is called prime if it is divisible by only 1 and itself.
# An integer val1 is a factor of another integer val2 if val2 / val1 is an integer.
class Solution:
    def distinctPrimeFactors(self, nums: list[int]) -> int:
        s = set()
        for n in nums:
            i = 2
            while i <= n // i:
                if n % i == 0:
                    s.add(i)
                    while n % i == 0:
                        n //= i
                i += 1
            if n > 1:
                s.add(n)
        return len(s)
