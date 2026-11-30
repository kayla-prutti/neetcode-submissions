class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const seen = new Set<string>();
        let left = 0;
        let maxLength = 0;
        for (let right = 0; right < s.length; right++) {
            // Remove characters until duplicate is gone
            while (seen.has(s[right])) {
                seen.delete(s[left]);
                left++;
            }
            // Add current character
            seen.add(s[right]);
            // Update longest length
            maxLength = Math.max(maxLength, right - left + 1);
        }
        return maxLength;
    }
}
