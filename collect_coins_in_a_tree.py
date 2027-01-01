# There exists an undirected and unrooted tree with n nodes indexed from 0 to n - 1. You are given an integer n and a 2D integer array edges of length n - 1, where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the tree. You are also given an array coins of size n where coins[i] can be either 0 or 1, where 1 indicates the presence of a coin in the vertex i.
# Initially, you choose to start at any vertex in the tree. Then, you can perform the following operations any number of times: 
# Collect all the coins that are at a distance of at most 2 from the current vertex, or
# Move to any adjacent vertex in the tree.
# Find the minimum number of edges you need to go through to collect all the coins and go back to the initial vertex.
# Note that if you pass an edge several times, you need to count it into the answer several times.
from typing import List
from collections import defaultdict, deque


class Solution:
    def collectTheCoins(self, coins: List[int], edges: List[List[int]]) -> int:
        g = defaultdict(set)
        for a, b in edges:
            g[a].add(b)
            g[b].add(a)
        q = deque(i for i in range(len(coins)) if len(g[i]) == 1 and coins[i] == 0)
        while q:
            i = q.popleft()
            for j in g[i]:
                g[j].remove(i)
                if ((coins[j] == 0) and (len(g[j]) == 1)):
                    q.append(j)
            g[i].clear()
        for k in range(2):
            q = [i for i in range(len(coins)) if len(g[i]) == 1]
            for i in q:
                for j in g[i]:
                    g[j].remove(i)
                g[i].clear()
        return sum(len(g[a]) > 0 and len(g[b]) > 0 for a, b in edges) * 2
