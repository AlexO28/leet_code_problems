/*
You are given a string s containing one or more words. Every consecutive pair of words is separated by a single space ' '.
A string t is an anagram of string s if the ith word of t is a permutation of the ith word of s.
For example, "acb dfe" is an anagram of "abc def", but "def cab" and "adc bef" are not.
Return the number of distinct anagrams of s. Since the answer may be very large, return it modulo 109 + 7.
*/
function countAnagrams(s: string): number {
    let res: number = 1;
    let mul: number = 1;
    for (const word of s.split(/\s+/)) {
        const counter: Map<string, number> = new Map<string, number>();
        for (let i: number = 0; i < word.length; ++i) {
            if (counter.has(word[i])) {
                counter.set(word[i], counter.get(word[i])! + 1); 
            } else {
                counter.set(word[i], 1);
            };
            mul = mul * counter.get(word[i])! % 1000000007;
            res = res * (i + 1) % 1000000007;
        };
    };
    return Number((BigInt(res) * modPow(BigInt(mul), 1000000005n)) % 1000000007n);
};


function modPow(base: bigint, exp: bigint): bigint {
    let result: bigint = 1n;
    base %= 1000000007n;
    while (exp > 0n) {
        if (exp % 2n === 1n) {
            result = (result * base) % 1000000007n;
        }
        exp >>= 1n;
        base = (base * base) % 1000000007n;
    }
    return result;
};
