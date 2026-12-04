/*
You are given a 0-indexed integer array stations of length n, where stations[i] represents the number of power stations in the ith city.
Each power station can provide power to every city in a fixed range. In other words, if the range is denoted by r, then a power station at city i can provide power to all cities j such that |i - j| <= r and 0 <= i, j <= n - 1.
Note that |x| denotes absolute value. For example, |7 - 5| = 2 and |3 - 10| = 7.
The power of a city is the total number of power stations it is being provided power from.
The government has sanctioned building k more power stations, each of which can be built in any city, and have the same range as the pre-existing ones.
Given the two integers r and k, return the maximum possible minimum power of a city, if the additional power stations are built optimally.
Note that you can build the k power stations in multiple cities.
*/
function maxPower(stations: number[], r: number, k: number): number {
    const d: bigint[] = new Array(stations.length + 1).fill(0n);
    const s: bigint[] = new Array(d.length).fill(0n);
    for (let i: number = 0; i < stations.length; ++i) {
        const left: number = Math.max(0, i - r);
        const right: number = Math.min(i + r, stations.length - 1);
        d[left] += BigInt(stations[i]);
        d[right + 1] -= BigInt(stations[i]);
    }
    s[0] = d[0];
    for (let i: number = 1; i < d.length; ++i) {
        s[i] = s[i - 1] + d[i];
    }
    let left: bigint = 0n;
    let right: bigint = 1n << 40n;
    while (left < right) {
        const mid: bigint = (left + right + 1n) >> 1n;
        if (check(mid, BigInt(k), d, s, r)) {
            left = mid;
        } else {
            right = mid - 1n;
        }
    }
    return Number(left);
};

function check(x: bigint, k: bigint, d: bigint[], s: bigint[], r: number): boolean {
    d.fill(0n);
    let t: bigint = 0n;
    for (let i: number = 0; i < d.length - 1; ++i) {
        t += d[i];
        const dist: bigint = x - (s[i] + t);
        if (dist > 0) {
            if (k < dist) {
                return false;
            }
            k -= dist;
            const j: number = Math.min(i + r, d.length - 2);
            const left: number = Math.max(0, j - r);
            const right: number = Math.min(j + r, d.length - 2);
            d[left] += dist;
            d[right + 1] -= dist;
            t += dist;
        }
    }
    return true;
};
