# Alice has an undirected tree with n nodes labeled from 0 to n - 1. The tree is represented as a 2D integer array edges of length n - 1 where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the tree.
# Alice wants Bob to find the root of the tree. She allows Bob to make several guesses about her tree. In one guess, he does the following:
# Chooses two distinct integers u and v such that there exists an edge [u, v] in the tree.
# He tells Alice that u is the parent of v in the tree.
# Bob's guesses are represented by a 2D integer array guesses where guesses[j] = [uj, vj] indicates Bob guessed uj to be the parent of vj.
# Alice being lazy, does not reply to each of Bob's guesses, but just says that at least k of his guesses are true.
# Given the 2D integer arrays edges, guesses and the integer k, return the number of possible nodes that can be the root of Alice's tree. If there is no such tree, return 0.
from collections import defaultdict, Counter


class Solution:
    def rootCount(self, edges: list[list[int]], guesses: list[list[int]], k: int) -> int:
        g = defaultdict(list)
        for a, b in edges:
            g[a].append(b)
            g[b].append(a)
        gs = Counter((u, v) for u, v in guesses)
        cnt = 0
        stk = [(0, -1)]
        while stk:
            i, fa = stk.pop()
            for j in g[i]:
                if j != fa:
                    cnt += gs[(i, j)]
                    stk.append((j, i))
        res = 0
        walk = [(0, -1, cnt)]
        while walk:
            i, fa, c = walk.pop()
            res += c >= k
            for j in g[i]:
                if j != fa:
                    walk.append((j, i, c - gs[(i, j)] + gs[(j, i)]))
        return res
