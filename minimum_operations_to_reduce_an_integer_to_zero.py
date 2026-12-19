# You are given a positive integer n, you can do the following operation any number of times:
# Add or subtract a power of 2 from n.
# Return the minimum number of operations to make n equal to 0.
# A number x is power of 2 if x == 2i where i >= 0.
class Solution:
    def minOperations(self, n: int) -> int:
        res = 0
        cnt = 0
        while n > 0:
            if n & 1:
                cnt += 1
            elif cnt > 0:
                res += 1
                cnt = 0 if cnt == 1 else 1
            n >>= 1
        if cnt == 1:
            res += 1
        elif cnt > 1:
            res += 2
        return res
