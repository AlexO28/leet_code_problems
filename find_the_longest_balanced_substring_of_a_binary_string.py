# You are given a binary string s consisting only of zeroes and ones.
# A substring of s is considered balanced if all zeroes are before ones and the number of zeroes is equal to the number of ones inside the substring. Notice that the empty substring is considered a balanced substring.
# Return the length of the longest balanced substring of s.
# A substring is a contiguous sequence of characters within a string.
class Solution:
    def findTheLongestBalancedSubstring(self, s: str) -> int:
        for curlen in range(len(s), 0, -1):
            if (curlen % 2 == 1):
                continue
            for i in range(len(s) - curlen + 1):
                search_zero = True
                num_zeros = 0
                num_ones = 0
                for elem in s[i: (i + curlen)]:
                    if elem == "0":
                        if not search_zero:
                            break
                        else:
                            num_zeros += 1
                    else:
                        if search_zero:
                            search_zero = False
                        num_ones += 1
                else:
                    if num_zeros == num_ones:
                        return curlen
        return 0
    
