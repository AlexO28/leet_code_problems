# There is a knight on an n x n chessboard. In a valid configuration, the knight starts at the top-left cell of the board and visits every cell on the board exactly once.
# You are given an n x n integer matrix grid consisting of distinct integers from the range [0, n * n - 1] where grid[row][col] indicates that the cell (row, col) is the grid[row][col]th cell that the knight visited. The moves are 0-indexed.
# Return true if grid represents a valid configuration of the knight's movements or false otherwise.
# Note that a valid knight move consists of moving two squares vertically and one square horizontally, or two squares horizontally and one square vertically. The figure below illustrates all the possible eight moves of a knight from some cell.
class Solution:
    def checkValidGrid(self, grid: list[list[int]]) -> bool:
        moves = {}
        max_val = len(grid) * len(grid[0])
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                moves[grid[i][j]] = (i, j)
        if moves[0] != (0, 0):
            return False
        start_pos = moves[0]
        for ind in range(1, max_val):
            if self.valid_move(start_pos, moves[ind]):
                start_pos = moves[ind]
            else:
                return False
        return True


    def valid_move(self, start_pos, cur_pos):
        if (cur_pos[0] == start_pos[0] - 2) or (cur_pos[0] == start_pos[0] + 2):
            return (cur_pos[1] == start_pos[1] + 1) or (cur_pos[1] == start_pos[1] - 1)
        elif (cur_pos[0] == start_pos[0] - 1) or (cur_pos[0] == start_pos[0] + 1):
            return (cur_pos[1] == start_pos[1] + 2) or (cur_pos[1] == start_pos[1] - 2)
        else:
            return False
