/*
You are given a 0-indexed two-dimensional integer array nums.
Return the largest prime number that lies on at least one of the diagonals of nums. In case, no prime is present on any of the diagonals, return 0.
Note that:
An integer is prime if it is greater than 1 and has no positive integer divisors other than 1 and itself.
An integer val is on one of the diagonals of nums if there exists an integer i for which nums[i][i] = val or an i for which nums[i][nums.length - i - 1] = val.
*/
function diagonalPrime(nums: number[][]): number {
    const candidates: Set<number> = new Set<number>();
    for (let i: number = 0; i < nums.length; ++i) {
        candidates.add(nums[i][i]);
        candidates.add(nums[i][nums.length - i - 1]);
    };
    const candidatesArr: number[] = Array.from(candidates.values());
    candidatesArr.sort((a, b) => b - a);
    for (const num of candidatesArr) {
        if (isPrime(num)) {
            return num;
        };
    };
    return 0;
};


function isPrime(num: number): boolean {
    if (num === 1) {
        return false;
    } else if (num === 2) {
        return true;
    } else if (num === 3) {
        return true;
    } else {
        const upper: number = Math.ceil(num ** 0.5);
        for (let j = 2; j <= upper; ++j) {
            if (num % j === 0) {
                return false;
            }
        };
        return true;
    };
};
