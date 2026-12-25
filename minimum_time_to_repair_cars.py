# You are given an integer array ranks representing the ranks of some mechanics. ranksi is the rank of the ith mechanic. A mechanic with a rank r can repair n cars in r * n2 minutes.
# You are also given an integer cars representing the total number of cars waiting in the garage to be repaired.
# Return the minimum time taken to repair all the cars.
# Note: All the mechanics can repair the cars simultaneously.from functools import cache
class Solution:
    def repairCars(self, ranks: list[int], cars: int) -> int:
        self.cars = cars
        self.ranks = ranks
        self.ranks.sort(reverse = True)
        max_val = min(ranks) * cars * cars
        min_val = 1
        while max_val - min_val > 1:
            mid_val = (max_val + min_val) // 2
            if self._repairCarsPerTime(mid_val):
                max_val = mid_val
            else:
                min_val = mid_val
        if max_val == min_val:
            return max_val
        else:
            if self._repairCarsPerTime(min_val):
                return min_val
            else:
                return max_val

    @cache
    def _repairCarsPerTime(self, x):
        total = 0
        for rank in self.ranks:
            total += int((x / rank) ** 0.5)
            if total >= self.cars:
                return True
        return False
