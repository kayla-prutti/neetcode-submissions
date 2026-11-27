class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        // Check if both strings have the same length
        // If not, return false
        // Create a **Hash Map** to store letter frequencies
        // Loop through string s
        // Count how many times each letter appears
        // Store each letter as a key and its frequency as a value
        // Loop through string t
        // Check if the letter exists and its count is greater than 0
        // If not, return false
        // Otherwise, decrease the letter's count by 1
        // If all letters match, return true

        // Time Complexity: O(n) (Linear)

        if(s.length !== t.length) return false;

        const map = new Map<string, number>();
        for(let i = 0; i < s.length; i++){
            map.set(s[i], (map.get(s[i]) ?? 0) + 1);
        }
        for(let j=0; j<t.length; j++){
            const count = map.get(t[j]) ?? 0;
            if(count === 0){
                return false
            }
            map.set(t[j], count - 1)
        }
        return true
    }
}
