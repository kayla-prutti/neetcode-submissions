class Solution {
    /**
     * @param {character[]} s
     * @return {void} Do not return anything, modify s in-place instead.
     */

    //1. Set left = 0
    //2. Set right = length of array - 1
    //3. WHILE left < right:
        //a. Save the left character in temp
        //b. Replace left character with right character
        //c. Replace right character with temp
        //d. Move left forward by 1
        //e. Move right backward by 1
    //4. Stop when left >= right
    
//“I use two pointers, one at the beginning and one at the end. I swap the characters and move both pointers toward the center until they meet.”

    // Complexity
    //“Time complexity is O(n) because we traverse half the array, and space complexity is O(1) because we swap characters in place without using additional memory proportional to the input size.”
    reverseString(s: string[]): void {
        let left = 0;
        let right = s.length-1

        while(left < right){
            const temp = s[left];
            s[left] = s[right];
            s[right] = temp;

            left++;
            right--;
        }
    }
}
