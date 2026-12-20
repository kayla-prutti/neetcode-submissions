class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        // use 2 points 
        // initail maxCount = 0;
        // initail currentCount = 0;
        // initail minHeight = 0;
        // start from left and right
        // find the container by finding minimun of height form 2 numbers
        // find maximum of maxCount and currentCount
        // keep moving short side
        // if left < right, move left++
        // if right < left. move right--
        let maxCount = 0;
        let currentCount = 0;
        let height = 0;
        let width = 0;

        let left = 0;
        let right = heights.length - 1;

        while(left < right){
            height = Math.min(heights[left], heights[right])
            width = right - left;
            currentCount = height * width;
            maxCount = Math.max(currentCount , maxCount);
            if(heights[left] < heights[right]){
                left++;
            }else{
                right--;
            }
        }
        return maxCount;
    }
}
