# You are given an array of positive integers price where price[i] denotes the price of the ith candy and a positive integer k.
# The store sells baskets of k distinct candies. The tastiness of a candy basket is the smallest absolute difference of the prices of any two candies in the basket.
# Return the maximum tastiness of a candy basket.
from functools import cache


class Solution:
    def maximumTastiness(self, price: list[int], k: int) -> int:
        price.sort()
        self.price = price
        self.k = k
        x_left = 1
        x_right = price[-1] - price[0]
        if not self._check(x_left):
            return 0
        if self._check(x_right):
            return x_right
        while x_right - x_left > 1:
            x_mid = (x_left + x_right) // 2
            if self._check(x_mid):
                x_left = x_mid
            else:
                x_right = x_mid
        if x_right == x_left:
            return x_right
        else:
            if self._check(x_right):
                return x_right
            else:
                x_mid = (x_left + x_right) // 2
                if self._check(x_mid):
                    return x_mid
                else:
                    return x_left

    @cache
    def _check(self, x):
        busket_size = 1
        prev_price = self.price[0]
        for j in range(len(self.price)):
            if self.price[j] - prev_price >= x:
                busket_size += 1
                prev_price = self.price[j]
                if busket_size >= self.k:
                    return True
        return False
