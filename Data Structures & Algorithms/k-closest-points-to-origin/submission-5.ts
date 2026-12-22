class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        // find the value of eaach point
        // sort the value from a-b
        // slice to return the first k points
        const sorted = points.sort((a,b) => {
            const distanceA = a[0] ** 2 + a[1] ** 2;
            const distanceB = b[0] ** 2 + b[1] ** 2;
            return distanceA - distanceB
        })

        return sorted.slice(0, k)
    }
}
