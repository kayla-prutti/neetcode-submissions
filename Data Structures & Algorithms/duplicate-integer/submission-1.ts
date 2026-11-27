class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        // Loop through each number in the array
        // For each number, compare it with the remaining numbers
        // If two values are equal, return true
        // If no duplicates are found after checking all pairs, return false

        // Time Complexity: O(n²) (Quadratic)
        for(let i = 0; i < nums.length; i++){
            for(let j = i +1; j< nums.length; j++){
                if(nums[i] === nums[j]){
                    return true;
                }
            }
        }
        return false;
    }
}
