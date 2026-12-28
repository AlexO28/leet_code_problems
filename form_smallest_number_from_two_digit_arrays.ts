/*
Given two arrays of unique digits nums1 and nums2, return the smallest number that contains at least one digit from each array.
*/
function minNumber(nums1: number[], nums2: number[]): number {
    const digits1: boolean[] = new Array<boolean>(10).fill(false);
    const digits2: boolean[] = new Array<boolean>(10).fill(false);
    for (const num of nums1) {
        digits1[num - 1] = true;
    };
    for (const num of nums2) {
        digits2[num - 1] = true;
    }
    for (let i: number = 0; i < 10; ++i) {
        if (digits1[i] && digits2[i]) {
            return i + 1;
        }
    };
    let num1: number = 0;
    let num2: number = 0
    for (let i: number = 0; i < 10; ++i) {
        if (digits1[i]) {
            num1 = i + 1;
            break;
        };
    };
    for (let i: number = 0; i < 10; ++i) {
        if (digits2[i]) {
            num2 = i + 1;
            break;
        }
    };
    if (num1 < num2) {
        return 10 * num1 + num2;
    } else {
        return 10 * num2 + num1;
    };
};
