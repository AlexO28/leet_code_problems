/*You are given an m x n integer matrix grid and an array queries of size k.
Find an array answer of size k such that for each integer queries[i] you start in the top left cell of the matrix and repeat the following process:
If queries[i] is strictly greater than the value of the current cell that you are in, then you get one point if it is your first time visiting this cell, and you can move to any adjacent cell in all 4 directions: up, down, left, and right.
Otherwise, you do not get any points, and you end this process.
After the process, answer[i] is the maximum number of points you can get. Note that for each query you are allowed to visit the same cell multiple times.
Return the resulting array answer.*/
using System;
using System.Collections.Generic;


public class Solution {
    public int[] MaxPoints(int[][] grid, int[] queries) {
        int[][] qs = new int[queries.Length][];
        for (int i = 0; i < queries.Length; ++i) {
            qs[i] = new int[] { queries[i], i };
        }
        Array.Sort(qs, (a, b) => a[0] - b[0]);
        int[] res = new int[queries.Length];
        bool[ , ] vis = new bool[grid.Length, grid[0].Length];
        vis[0, 0] = true;
        PriorityQueue<int[], int> q = new PriorityQueue<int[], int>();
        q.Enqueue(new int[] { grid[0][0], 0, 0 }, grid[0][0]);
        int[] dirs = new int[] {-1, 0, 1, 0, -1};
        int cnt = 0;
        foreach (int[] e in qs) {
            while ((q.Count > 0) && (q.Peek()[0] < e[0])) {
                int[] p = q.Dequeue();
                ++cnt;
                for (int h = 0; h < 4; ++h) {
                    int x = p[1] + dirs[h];
                    int y = p[2] + dirs[h + 1];
                    if (x >= 0 && x < grid.Length && y >= 0 && y < grid[0].Length && !vis[x, y]) {
                        vis[x, y] = true;
                        q.Enqueue(new int[] {grid[x][y], x, y}, grid[x][y]);
                    }
                }
            }
            res[e[1]] = cnt;
        }
        return res;
    }
}
