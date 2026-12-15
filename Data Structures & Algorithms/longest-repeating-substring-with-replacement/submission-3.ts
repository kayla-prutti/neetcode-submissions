class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        // create map
        const map = new Map<string, number>();
        // set initial left and maxLength
        let left = 0;
        let maxLength = 0;
        // loop for right value
        for(let right=0; right<s.length; right++){
            // store map
            map.set(s[right], (map.get(s[right])??0) + 1);
            // check maxFreq
            let maxFreq = Math.max(...map.values());
            // set condition for window length - maxFreq more than k
            while(right - left + 1 - maxFreq > k){
                // reduce left value
                map.set(s[left], map.get(s[left]) !- 1);
                // move left
                left++;
                // update maxFreq
                maxFreq = Math.max(...map.values());
            }
            // update maxLength
            maxLength = Math.max(right - left + 1, maxLength)
        }
        return maxLength;
    }
}
