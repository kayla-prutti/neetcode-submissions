class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        let map = new Map<number[], number>
        for(let i=0; i<points.length; i++){
            let first = points[i][0] * points[i][0];
            let second = points[i][1] * points[i][1]

            let key = points[i];
            let value = first + second;
            map.set(key, value)
        }

        const sorted = [...map.entries()].sort((a,b) => a[1]-b[1]);
        const sliced = sorted.slice(0,k);

        return sliced.map(item => item[0]);;
    }
}
