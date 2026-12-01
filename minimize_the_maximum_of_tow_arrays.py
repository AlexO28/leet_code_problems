# We have two arrays arr1 and arr2 which are initially empty. You need to add positive integers to them such that they satisfy all the following conditions:
# arr1 contains uniqueCnt1 distinct positive integers, each of which is not divisible by divisor1.
# arr2 contains uniqueCnt2 distinct positive integers, each of which is not divisible by divisor2.
# No integer is present in both arr1 and arr2.
# Given divisor1, divisor2, uniqueCnt1, and uniqueCnt2, return the minimum possible maximum integer that can be present in either array.
from math import lcm
from bisect import bisect_left


class Solution:
    def minimizeSet(self, divisor1: int, divisor2: int, uniqueCnt1: int, uniqueCnt2: int) -> int:
        self.divisor1 = divisor1
        self.divisor2 = divisor2
        self.divisor = lcm(divisor1, divisor2)
        self.uniqueCnt1 = uniqueCnt1
        self.uniqueCnt2 = uniqueCnt2
        self.uniqueCnt = uniqueCnt1 + uniqueCnt2 
        return bisect_left(range(10000000000), True, key=self.find)
        

    def find(self, x):
        main_part, remainder = divmod(x, self.divisor1)
        cnt1 = main_part * (self.divisor1 - 1) + remainder
        main_part, remainder = divmod(x, self.divisor2)
        cnt2 = main_part * (self.divisor2 - 1) + remainder
        main_part, remainder = divmod(x, self.divisor)
        cnt = main_part * (self.divisor - 1) + remainder
        return (
            cnt1 >= self.uniqueCnt1
            and cnt2 >= self.uniqueCnt2
            and cnt >= self.uniqueCnt
        )
