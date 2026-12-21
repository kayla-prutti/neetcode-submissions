class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        // sort the distance
        // slice to return only k from points

        const sorted = points.sort((a,b) => {
            const distanceA = a[0] ** 2 + a[1] ** 2;
            const distanceB = b[0] ** 2 + b[1] ** 2;
            return distanceA - distanceB
        })
        console.log(sorted);

        return sorted.slice(0, k)
    }
}
