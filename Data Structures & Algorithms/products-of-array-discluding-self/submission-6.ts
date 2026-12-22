class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const output = [];
        const prefix = [];
        const suffix = [];

        let preProduce = 1;
        let sufProduce = 1;

        // find prefix      
        for(let i=0; i<nums.length; i++){
            prefix[i] = preProduce;
            preProduce = preProduce * nums[i];
        }

        // find suffix
        for(let i = nums.length-1; i>=0; i--){
            suffix[i] = sufProduce;
            sufProduce = sufProduce * nums[i];
        }
        console.log('prefix', prefix)
        console.log('suffix', suffix)
        // find products
        for(let i=0; i<nums.length; i++){
            output[i] = prefix[i] * suffix[i];
        }

        return output;
    }
}
