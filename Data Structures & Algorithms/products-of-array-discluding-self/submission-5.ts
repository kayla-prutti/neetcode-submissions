class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        // initail output to empty array
        // initail product to 0
        // produce eact nums[i] with other nums[j] in array, excep itself
        // [1,2,4,6]
        let output = [];
        
        let prefix = [];
        let suffix = [];

        let preProduct = 1;
        let sufProduct = 1;

        // dont confuse about multipy ***
        // preProduct and sufProduct store for next loop
        // don't expect those number to * nums[i] and think that would be the pre and suf

        // prefix
        for(let i=0; i<nums.length; i++){
            prefix[i] = preProduct; // [1, 1, 2, 8]
            preProduct = preProduct * nums[i];
        }

        //suffix
        for(let i=nums.length-1; i>=0; i--){
            suffix[i] = sufProduct; // [48, 24, 6, 1]
            sufProduct = sufProduct * nums[i];
        }

        for(let i=0; i<nums.length; i++){
            output[i] = prefix[i] * suffix[i];
        }

        return output;
    }
}
