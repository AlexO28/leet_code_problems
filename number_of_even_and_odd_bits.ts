/*
You are given a positive integer n.
Let even denote the number of even indices in the binary representation of n with value 1.
Let odd denote the number of odd indices in the binary representation of n with value 1.
Note that bits are indexed from right to left in the binary representation of a number.
Return the array [even, odd].
*/
function evenOddBit(n: number): number[] {
    const nStr: string = n.toString(2);
    let numEven: number = 0;
    let numOdd: number = 0;
    for (let i: number = 0; i < nStr.length; ++i) {
        if (nStr[nStr.length - i - 1] === "1") {
            if (i % 2 === 0) {
                ++numEven;
            } else {
                ++numOdd;
            }
        }
    };
    return [numEven, numOdd];
};
