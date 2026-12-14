/*
You are given a 0-indexed array of strings words and a 2D array of integers queries.
Each query queries[i] = [li, ri] asks us to find the number of strings present at the indices ranging from li to ri (both inclusive) of words that start and end with a vowel.
Return an array ans of size queries.length, where ans[i] is the answer to the ith query.
Note that the vowel letters are 'a', 'e', 'i', 'o', and 'u'.
*/
function vowelStrings(words: string[], queries: number[][]): number[] {
    const vowels: Set<string> = new Set(['a', 'e', 'i', 'o', 'u']);
    const s: number[] = new Array(words.length + 1).fill(0);
    words.forEach((w, i) => {
        const x: number = Number(vowels.has(w[0]) && vowels.has(w.at(-1)!));
        s[i + 1] = s[i] + x;
    });
    return queries.map(([l, r]) => s[r + 1] - s[l]);  
};
