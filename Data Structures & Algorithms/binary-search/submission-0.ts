class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // initial lef and right index
        // find mid
        // if mid = target return mid
        // if mid less than target keep moving left 1 index up after mid
        // otherwise move right down from mid
        // return mid id final return if find target
        // the rest of left and right is just helping to position new mid

        // O(log n)
        let left = 0;
        let right = nums.length-1;

        while(left <= right){
            let mid = Math.floor((left + right) / 2)
            if(nums[mid] == target){
                return mid
            }
            if(nums[mid] < target){
                left = mid + 1
            }else{
                right = mid - 1
            }
        }
        return -1
    }
}
