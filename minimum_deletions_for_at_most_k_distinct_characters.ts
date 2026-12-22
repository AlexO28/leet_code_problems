/*
You are given a string s consisting of lowercase English letters, and an integer k.
Your task is to delete some (possibly none) of the characters in the string so that the number of distinct characters in the resulting string is at most k.
Return the minimum number of deletions required to achieve this.
*/
function minDeletion(s: string, k: number): number {
    let counts: Map<string, number> = new Map<string, number>();
    for (const char of s) {
        counts.set(char, (counts.get(char) ?? 0) + 1);
    };
    let d: number = counts.size - k;
    if (d <= 0) {
        return 0;
    } else {
        counts = new Map([...counts.entries()].sort((a, b) => a[1] - b[1]));
        let count: number = 0;
        let res: number = 0;
        for (const [key, value] of counts) {
            if (count == d) {
                break;
            } else {
                ++count;
                res += value;
            };
        };
        return res;
    };
};
