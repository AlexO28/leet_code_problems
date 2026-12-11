/*
You are given an integer money denoting the amount of money (in dollars) that you have and another integer children denoting the number of children that you must distribute the money to.
You have to distribute the money according to the following rules:
All money must be distributed.
Everyone must receive at least 1 dollar.
Nobody receives 4 dollars.
Return the maximum number of children who may receive exactly 8 dollars if you distribute the money according to the aforementioned rules. If there is no way to distribute the money, return -1.
*/
function distMoney(money: number, children: number): number {
    money -= children;
    if (money < 0) {
        return -1;
    } else {
        const maxnum: number = Math.min(Math.floor(money / 7), children);
        for (let j: number = maxnum; j > 0; --j) {
            const remainingChildren = children - j;
            const remainingMoney = money - j * 7;
            if (((remainingChildren !== 0) || (remainingMoney === 0)) && ((remainingChildren !== 1) || (remainingMoney !== 3))) {
                return j;
            } 
        };
        return 0;
    };
};
