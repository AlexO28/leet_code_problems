# You are given a 2D integer array ranges where ranges[i] = [starti, endi] denotes that all integers between starti and endi (both inclusive) are contained in the ith range.
# You are to split ranges into two (possibly empty) groups such that:
# Each range belongs to exactly one group.
# Any two overlapping ranges must belong to the same group.
# Two ranges are said to be overlapping if there exists at least one integer that is present in both ranges.
# Return the total number of ways to split ranges into two groups. Since the answer may be very large, return it modulo 109 + 7.
class Solution:
    def countWays(self, ranges: list[list[int]]) -> int:
        ranges.sort()
        count = 0
        maxVal = -1
        for start, end in ranges:
            if start > maxVal:
                count += 1
            maxVal = max(maxVal, end)
        return pow(2, count, 1000000007)
