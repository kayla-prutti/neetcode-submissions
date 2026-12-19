class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        // initail output to empty array
        // initail product to 0
        // produce eact nums[i] with other nums[j] in array, excep itself

        let output = [];
        
        let prefix = [];
        let suffix = [];

        let preProduct = 1;
        let sufProduct = 1;

        // prefix
        for(let i=0; i<nums.length; i++){
            prefix[i] = preProduct;
            preProduct = preProduct * nums[i];
            // prefix.push(preProduct);
        }

        //suffix
        for(let i=nums.length-1; i>=0; i--){
            suffix[i] = sufProduct;
            sufProduct = sufProduct * nums[i];
            // suffix.push(sufProduct);
        }

        for(let i=0; i<nums.length; i++){
            output[i] = prefix[i] * suffix[i];
        }

        return output;
    }
}
