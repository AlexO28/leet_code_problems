# There is an undirected graph consisting of n nodes numbered from 1 to n. You are given the integer n and a 2D array edges where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi. The graph can be disconnected.
# You can add at most two additional edges (possibly none) to this graph so that there are no repeated edges and no self-loops.
# Return true if it is possible to make the degree of each node in the graph even, otherwise return false.
# The degree of a node is the number of edges connected to it.
from collections import defaultdict


class Solution:
    def isPossible(self, n: int, edges: list[list[int]]) -> bool:
        g = defaultdict(set)
        for a, b in edges:
            g[a].add(b)
            g[b].add(a)
        vs = [i for i, v in g.items() if len(v) & 1]
        if len(vs) == 0:
            return True
        if len(vs) == 2:
            if vs[0] not in g[vs[1]]:
                return True
            return any(vs[0] not in g[c] and c not in g[vs[1]] for c in range(1, n + 1))
        if len(vs) == 4:
            if vs[0] not in g[vs[1]] and vs[2] not in g[vs[3]]:
                return True
            if vs[0] not in g[vs[2]] and vs[1] not in g[vs[3]]:
                return True
            if vs[0] not in g[vs[3]] and vs[1] not in g[vs[2]]:
                return True
            return False
        return False
