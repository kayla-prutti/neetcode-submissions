class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        // use 2 points 
        // expect 3 sum as i + left + right;
        // initial total to 0
        // initial target to 0
        // sort nums in a-b
        // find i
        // set left and right
        // if total more than target, move right;
        // if total less that target move left;
        let total = 0;
        let target = 0;
        let output = [];

        nums.sort((a,b) => a-b);


        for(let i=0; i<nums.length; i++){

            //check duplication
            // const isIduplicate = nums[i] === nums[i-1]
            // const isLeftDuplicate = 
           if(nums[i] !== nums[i-1]){
            let left = i + 1;
            let right = nums.length - 1;

            while(left < right){
                total = nums[i] + nums[left] + nums[right]
                if(total < target){
                    left++;
                }else if(total > target){
                    right--;
                }else{
                    output.push([nums[i], nums[left], nums[right]])
                    left++;
                    right--;

                    // set condition to prevent duplicate set
                    while(nums[left] === nums[left -1]){
                        left++;
                    }
                    while(nums[right] === nums[right+1]){
                        right--;
                    }
                }
            }
           }
        }

        return output;
    }
}
