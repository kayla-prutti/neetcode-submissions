class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        let target = 0;
        let total = 0;
        const output = [];

        //sort
        nums.sort((a,b)=> a-b);
        
        for(let i=0; i<nums.length; i++){

            if(nums[i] !== nums[i - 1]){
                let left = i+1;
                let right = nums.length-1;
                while(left < right){
                    total = nums[i] + nums[left] + nums[right];
                    if(total < target){
                        left++;
                    }else if(total > target){
                        right--;
                    }else{
                        output.push([nums[i], nums[left], nums[right]])
                        left++;
                        right--;

                        while(left < right && nums[left] === nums[left-1]){
                            left++;
                        }
                        while(left < right && nums[right] === nums[right+1]){
                            right--;
                        }
                    }               
                }
            }
        }
        return output;
    }
}
