class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // create the map to store frequent
        // turn map into array
        // sort value
        // pict first k
        // return key in array
        const map = new Map<number, number>();
        for(let i=0; i<nums.length; i++){
            let count = (map.get(nums[i]) ?? 0) + 1;
            map.set(nums[i], count);
        }
        const arr = Array.from(map.entries())
        arr.sort((a,b) => b[1]-a[1])
        arr.splice(k)
        return arr.map(item => item[0])
    }
}
