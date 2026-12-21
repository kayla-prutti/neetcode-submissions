class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // use sliding windows
        // create set
        // if set didn't have right, add right
        // if set have right, keep remove left
        const set = new Set();
        let maxLength = 0;
        let left = 0;

        for(let right=0; right<s.length; right++){
            while(set.has(s[right])){
                set.delete(s[left])
                left++;
            }
            set.add(s[right]);
            maxLength = Math.max(maxLength, right - left + 1);
        }
        return maxLength;
    }
}
