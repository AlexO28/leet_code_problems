# You are given an integer array banned and two integers n and maxSum. You are choosing some number of integers following the below rules:
# The chosen integers have to be in the range [1, n].
# Each integer can be chosen at most once.
# The chosen integers should not be in the array banned.
# The sum of the chosen integers should not exceed maxSum.
# Return the maximum number of integers you can choose following the mentioned rules.
class Solution:
    def maxCount(self, banned: list[int], n: int, maxSum: int) -> int:
        banned = set([elem for elem in banned if elem <= n])
        max_num = 0
        summa = 0
        for j in range(1, n + 1):
            if j not in banned:
                summa += j
                if summa > maxSum:
                    break
                else:
                    max_num += 1
        return max_num
