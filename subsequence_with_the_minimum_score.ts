/*
You are given two strings s and t.
You are allowed to remove any number of characters from the string t.
The score of the string is 0 if no characters are removed from the string t, otherwise:
Let left be the minimum index among all removed characters.
Let right be the maximum index among all removed characters.
Then the score of the string is right - left + 1.
Return the minimum possible score to make t a subsequence of s.
A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., "ace" is a subsequence of "abcde" while "aec" is not).
*/
function minimumScore(s: string, t: string): number {
    const m: number = s.length;
    const n: number = t.length;
    const f: number[] = new Array<number>(n).fill(Infinity);
    const g: number[] = new Array<number>(n).fill(-1);
    let i: number = 0;
    let j: number = 0;
    while ((i < m) && (j < n)) {
        if (s[i] === t[j]) {
            f[j++] = i;
        };
        ++i;
    };
    i = m - 1;
    j = n - 1;
    while ((i >= 0) && (j >= 0)) {
        if (s[i] === t[j]) {
            g[j--] = i;
        }
        --i;
    }
    let left: number = 0;
    let right: number = n + 1;
    while (left < right) {
        const mid: number = left + Math.floor((right - left) / 2);
        if (check(mid, m, n, f, g)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
};


function check(x: number, m: number, n: number, f: number[], g: number[]): boolean {
    for (let k: number = 0; k < n; ++k) {
        const i: number = k - 1;
        const j: number = k + x;
        const l: number = (i >= 0) ? f[i] : - 1;
        const r: number = (j < n) ? g[j] : m + 1;
        if (l < r) {
            return true;
        }
    };
    return false;
};
