class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if(nums.length === 0) return 0;

        let count = 0;
        let maxCount = 0;
        // sort the number
        nums.sort((a,b)=>a-b)

        // no duplicate
        // if 1 value more than prior value, count++
        // if not set count at 1
        // store maxCount, then return
        for(let i=0; i<nums.length; i++){
            if(nums[i] === nums[i - 1]){
                continue;
            }else if(nums[i] === nums[i-1] + 1){
                count++;
            }else{
                count = 1;
            }
            maxCount = Math.max(count, maxCount)
        }
        return maxCount
    }
}
