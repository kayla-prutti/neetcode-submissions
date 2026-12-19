class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // initail count
        // initail maxLength
        
        // sort nums of array
        // don't count duplicate number
        // compare nums[i] if it have more value that previuse one just 1
        if (nums.length === 0) return 0;
        
        let count = 0;
        let maxCount = 0;

        nums.sort((a,b) => a-b);

        for(let i=0; i<nums.length; i++){
            if(nums[i] === nums[i-1]){
                continue;
            }
            else if(nums[i] === nums[i-1]+1){
                count++;
            }else{
                count = 1; // reset when it not frequent ex: 1,2,3,5,6
                // at 5 start to reset
                // easy to forget ** REMEMBER
            }
            maxCount = Math.max(count, maxCount)
        }
        return maxCount;
    }
}
