class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const map = new Map<string, number>();

        let left = 0;
        let maxLength = 0;

        for(let right=0; right<s.length; right++){
            map.set(s[right], (map.get(s[right])??0) + 1);

            let maxFreq = Math.max(...map.values());
            
            // let windowLength = right - left + 1;
            // let changeChar = windowLength - maxFreq;
            while(right - left + 1 - maxFreq > k){
                map.set(s[left], map.get(s[left]) !- 1);
                left++;
                maxFreq = Math.max(...map.values());
                // windowLength = right - left + 1;
                // changeChar = windowLength - maxFreq;
            }
            maxLength = Math.max(right - left + 1, maxLength)
        }
        return maxLength;
    }
}
