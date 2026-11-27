class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // Loop through each number in the array
        // For each number, loop through the remaining numbers
        // Check if the sum of the two numbers equals the target
        // If they match, return their indices
        // Make sure we don't use the same index twice

        // complexity classifications
        // * Time Complexity: O(n²) (quadratic)
        // * Space Complexity: O(1) (constant)
        for(let i = 0; i < nums.length; i++){
            for(let j = i + 1; j< nums.length; j++){
                if(nums[i] + nums[j] === target){
                    return [i, j];
                }
            }
        }
    }
}
