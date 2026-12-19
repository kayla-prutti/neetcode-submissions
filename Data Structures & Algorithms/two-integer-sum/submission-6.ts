class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // sum outer and inner loop to see if it match target
        for(let i=0; i<nums.length; i++){
            for(let j=i+1; j<nums.length; j++){
                let sum = nums[i] + nums[j];
                if(sum === target){
                    return [i,j];
                }
            }
        }
        return [];
    }
}
