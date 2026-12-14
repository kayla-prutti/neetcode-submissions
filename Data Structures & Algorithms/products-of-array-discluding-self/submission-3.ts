class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefix: number[] = [];
        const suffix: number[] = [];
        const output: number[] = [];

        let preProduct = 1;
        let sufProduct = 1;
        for(let i=0; i<nums.length; i++){
            prefix[i] = preProduct;
            preProduct = preProduct * nums[i];
        }
        for(let i = nums.length-1; i>=0; i--){
            suffix[i] = sufProduct;
            sufProduct = sufProduct * nums[i];
        }

        for(let i=0; i<nums.length; i++){
            output[i] = prefix[i] * suffix[i];
        }
        return output;
    }
}
