class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        // set sum to 0
        // set target to 0
        // sort number
        // loop to find i
        // set left and right
        // in while loop left < right
        // if sum < target, move left
        // if sum > target, move right
        let sum = 0;
        const target = 0;
        nums.sort((a,b)=> a-b);

        const arr = [];

        for(let i=0; i<nums.length; i++){
            // skip duplicate value from previous value
            if(nums[i] !== nums[i -1]){
                let left = i+1;
                let right = nums.length-1;
                while(left<right){
                    sum = nums[i] + nums[left] + nums[right];
                    if(sum < target){
                        left++;
                    }else if(sum > target){
                        right--;
                    }else{
                        arr.push([nums[i], nums[left], nums[right]])
                        left++;
                        right--;
                        // set condition to prevent duplicate set
                        while(left < right && nums[left] === nums[left -1]){
                            left++;
                        }
                        while(left < right && nums[right] === nums[right+1]){
                            right--;
                        }
                    }
                }
            }
        }
        return arr;
    }
}
