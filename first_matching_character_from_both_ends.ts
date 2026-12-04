/*
You are given a string s of length n consisting of lowercase English letters.
Return the smallest index i such that s[i] == s[n - i - 1].
If no such index exists, return -1.
*/
function firstMatchingIndex(s: string): number {
    for (let i: number = 0; i < s.length; ++i) {
        const ii: number = s.length - i - 1;
        if (ii < i) {
            break;
        } else if (s[i] == s[ii]) {
            return i;
        }
    };
    return -1;
};
