/*
You are given an array bulbs of integers between 1 and 100.
There are 100 light bulbs numbered from 1 to 100. All of them are switched off initially.
For each element bulbs[i] in the array bulbs:
If the bulbs[i]th light bulb is currently off, switch it on.
Otherwise, switch it off.
Return the list of integers denoting the light bulbs that are on in the end, sorted in ascending order. If no bulb is on, return an empty list.
*/
function toggleLightBulbs(bulbs: number[]): number[] {
    const allBulbs: boolean[] = new Array<boolean>(101).fill(false);
    for (const bulb of bulbs) {
        if (allBulbs[bulb]) {
            allBulbs[bulb] = false;
        } else {
            allBulbs[bulb] = true;
        };
    };
    let res: number[] = [];
    for (let i: number = 1; i <= 100; ++i) {
        if (allBulbs[i]) {
            res.push(i);
        };
    };
    return res;
};
