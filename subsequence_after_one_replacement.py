# You are given two strings s and t consisting of lowercase English letters.
# You may choose at most one index in s and replace the character at that index with any lowercase English letter.
# Return true if it is possible to make s a subsequence of t; otherwise, return false.
class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        if len(s) > len(t):
            return False
        i0 = 0
        i1 = 0
        j = 0
        while (i1 < len(s)) and (j < len(t)):
            if s[i1] == t[j]:
                i1 += 1
            i1 = max(i1, i0 + 1)
            if s[i0] == t[j]:
                i0 += 1
            j += 1
        return i1 == len(s)
