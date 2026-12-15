class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        // initail maxArea to 0;
        // initail area to 0 (width * height)
        // initail left and right
        // set conditiopn left < right
        // if left value less that rigth value move left
        // otherwise move right
        // update area and maxArea

        let area = 0;
        let maxArea = 0;
        let left = 0;
        let right = heights.length-1;

        while(left < right){
            area = (right - left) * Math.min(heights[left], heights[right])
            maxArea = Math.max(maxArea, area)
            if(heights[left] < heights[right]){
                left++;
            }else{
                right--;
            }
        }
        return maxArea;
    }
}
