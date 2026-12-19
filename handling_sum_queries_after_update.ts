/*
You are given two 0-indexed arrays nums1 and nums2 and a 2D array queries of queries. There are three types of queries:
For a query of type 1, queries[i] = [1, l, r]. Flip the values from 0 to 1 and from 1 to 0 in nums1 from index l to index r. Both l and r are 0-indexed.
For a query of type 2, queries[i] = [2, p, 0]. For every index 0 <= i < n, set nums2[i] = nums2[i] + nums1[i] * p.
For a query of type 3, queries[i] = [3, 0, 0]. Find the sum of the elements in nums2.
Return an array containing all the answers to the third type queries.
*/
function handleQuery(nums1: number[], nums2: number[], queries: number[][]): number[] {
    const tree: SegmentTree = new SegmentTree(nums1);
    let s: number = nums2.reduce((acc, val) => acc + val, 0);
    const res: number[] = [];
    for (const [op, a, b] of queries) {
        if (op === 1) {
            tree.modify(1, a + 1, b + 1);
        } else if (op === 2) {
            s += a * tree.query(1, 1, nums1.length);
        } else {
            res.push(s);
        }
    }
    return res;    
};

class SegmentTree {
    private nums: number[];
    private tr: TreeNodeCustom[];

    constructor(nums: number[]) {
        this.nums = nums;
        this.tr = Array.from({ length: nums.length << 2 }, () => new TreeNodeCustom());
        this.build(1, 1, nums.length);
    }

    private build(u: number, l: number, r: number): void {
        this.tr[u].l = l;
        this.tr[u].r = r;
        if (l === r) {
            this.tr[u].s = this.nums[l - 1];
            return;
        }
        const mid: number = (l + r) >> 1;
        this.build(u << 1, l, mid);
        this.build((u << 1) | 1, mid + 1, r);
        this.pushup(u);
    }

    modify(u: number, l: number, r: number): void {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            this.tr[u].lazy ^= 1;
            this.tr[u].s = this.tr[u].r - this.tr[u].l + 1 - this.tr[u].s;
            return;
        }
        this.pushdown(u);
        const mid: number = (this.tr[u].l + this.tr[u].r) >> 1;
        if (l <= mid) {
            this.modify(u << 1, l, r);
        }
        if (r > mid) {
            this.modify((u << 1) | 1, l, r);
        }
        this.pushup(u);
    }

    query(u: number, l: number, r: number): number {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u].s;
        }
        this.pushdown(u);
        const mid: number = (this.tr[u].l + this.tr[u].r) >> 1;
        let res: number = 0;
        if (l <= mid) {
            res += this.query(u << 1, l, r);
        }
        if (r > mid) {
            res += this.query((u << 1) | 1, l, r);
        }
        return res;
    }

    private pushup(u: number): void {
        this.tr[u].s = this.tr[u << 1].s + this.tr[(u << 1) | 1].s;
    }

    private pushdown(u: number): void {
        if (this.tr[u].lazy) {
            const mid: number = (this.tr[u].l + this.tr[u].r) >> 1;
            this.tr[u << 1].s = mid - this.tr[u].l + 1 - this.tr[u << 1].s;
            this.tr[u << 1].lazy ^= 1;
            this.tr[(u << 1) | 1].s = this.tr[u].r - mid - this.tr[(u << 1) | 1].s;
            this.tr[(u << 1) | 1].lazy ^= 1;
            this.tr[u].lazy ^= 1;
        }
    }
}

class TreeNodeCustom {
    l: number = 0;
    r: number = 0;
    s: number = 0;
    lazy: number = 0;
}
