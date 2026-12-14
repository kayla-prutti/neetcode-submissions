class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        // edge case if nums length is 0 return 0
        // sort array of nums
        // set count and maxCount
        // check condiftion if i actully Consecutive Sequence
        // if duplicate nums[i] just skip
        // store maxCount
        // reset count when loop break

        if (nums.length === 0) return 0;

        nums.sort((a,b)=> a-b);

        let count = 1;
        let maxCount = 1;

        for(let i=1; i<nums.length; i++){
            if(nums[i] === nums[i-1]+1){
                count++;
            }
            else if(nums[i] === nums[i-1]){
                continue;
            }else{
                count = 1;
            }

            maxCount = Math.max(maxCount, count);
            // if(count > maxCount){
            //     maxCount = count;
            // }
        }
        return maxCount;
    }
}
