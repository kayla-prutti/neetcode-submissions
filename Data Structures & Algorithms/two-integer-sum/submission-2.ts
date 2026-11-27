class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // loop nums
        // sum 2 index value in array of it meet the target
        // i and j can not be the same index when try to sum
        for(let i = 0; i < nums.length; i++){
            for(let j = i + 1; j< nums.length; j++){
                if(nums[i] + nums[j] === target){
                    return [i, j];
                }
            }
        }
    }
}
