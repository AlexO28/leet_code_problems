# You are given a 2D integer array items, where items[i] = [factori, pricei] represents the ith item. You are also given an integer budget.
# There are unlimited copies of each item available for purchase. You may buy any number of copies of any items such that the total cost of the purchased copies is at most budget.
# After buying items, you may receive free copies according to the following rules:
# Each purchased copy of item i can give you at most one free copy of another item j.
# The free item must satisfy i != j and factori divides factorj.
# For each ordered pair (i, j), you can receive a free copy of item j from purchases of item i at most once, regardless of how many copies of item i you buy.
# The same item j can be received multiple times for free if it is received from purchases of different item types.
# Return the maximum total number of item copies you can obtain, including both purchased copies and free copies, while spending at most budget on purchased items.
from typing import List
from math import inf
from collections import defaultdict


class Solution:
    def maximumSaleItems(self, items: List[List[int]], budget: int) -> int:
        cnt = [0] * (max(f for f, _ in items) + 1)
        for f, _ in items:
            cnt[f] += 1
        total = [0] * len(cnt)
        for i in range(1, len(total)):
            if cnt[i] > 0:
                for j in range(i, len(total), i):
                    total[i] += cnt[j]
        min_p = min(p for _, p in items)
        group = defaultdict(int)
        for f, price in items:
            if price >= 2 * min_p:
                continue
            group[price] += total[f] - 1
        result = 0
        for p in sorted(group):
            c = min(group[p], budget // p)
            result += 2 * c
            budget -= c * p
            if budget == 0:
                break
        result += budget // min_p
        return result
