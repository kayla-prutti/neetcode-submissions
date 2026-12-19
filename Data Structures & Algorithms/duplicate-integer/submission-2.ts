class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        // sort the array
        // create map
        // loop array to check if item already exist
        // if yes, return false, if not add to ma and return true;

        nums.sort((a,b) => a-b);
        const map = new Map<number, number>();
        
        for(let i=0; i<nums.length; i++){
            if(!map.has(nums[i])){
                map.set(nums[i], 1);
            }else{
                return true
            }
        }
        return false;
    }
}
