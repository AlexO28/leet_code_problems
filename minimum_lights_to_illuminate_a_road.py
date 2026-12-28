# You are given an integer array lights of length n, representing positions 0 through n - 1 on a road.
# For each position i:
# If lights[i] = v, where v > 0, there is a working bulb at position i that illuminates every position from max(0, i - v) to min(n - 1, i + v), inclusive.
# If lights[i] = 0, there is no working bulb at position i.
# A position is visible if it is illuminated by at least one working bulb.
# You may install additional bulbs at any positions. Each additional bulb installed at position j illuminates positions from max(0, j - 1) to min(n - 1, j + 1), inclusive.
# Return the minimum number of additional bulbs required to make every position on the road visible.
class Solution:
    def minLights(self, lights: list[int]) -> int:
        d = [0] * len(lights)
        n = len(lights) - 1
        for i, v in enumerate(lights):
            if v > 0:
                l = max(0, i - v)
                r = min(n, i + v)
                d[l] += 1
                if r + 1 <= n:
                    d[r + 1] -= 1
        s = 0
        cnt = 0
        res = 0
        for x in d:
            s += x
            if s == 0:
                cnt += 1
            else:
                res += (cnt + 2) // 3
                cnt = 0
        res += (cnt + 2) // 3
        return res
