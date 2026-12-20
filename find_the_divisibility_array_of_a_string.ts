/*
You are given a 0-indexed string word of length n consisting of digits, and a positive integer m.
The divisibility array div of word is an integer array of length n such that:
div[i] = 1 if the numeric value of word[0,...,i] is divisible by m, or
div[i] = 0 otherwise.
Return the divisibility array of word.
*/
function divisibilityArray(word: string, m: number): number[] {
    const res: number[] = [];
    let x: number = 0;
    for (const c of word) {
        x = (x * 10 + Number(c)) % m;
        res.push(x === 0 ? 1 : 0);
    }
    return res;
};
