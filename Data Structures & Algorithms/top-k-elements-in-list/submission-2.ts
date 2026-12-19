class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // goal, return top k frequent (example top 3)
        // create map
        // store key value in map
        // sort value and store only top k
        // return those key in array
        const map = new Map<number, number>()
        for(let i=0; i<nums.length; i++){
            map.set(nums[i], (map.get(nums[i]) ?? 0) + 1);
        }
        const arr = [...map.entries()]
        arr.sort((a, b) => b[1]-a[1])
        const topK = arr.slice(0,k);
        return topK.map(item => item[0])
    }
}
