class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        // use first string as comaprison
        // interate nest loop
        // assume strings should start at the same char
        const main = strs[0];
        let prefix = "";

        for(let i=0; i<main.length; i++){
            for(let j=1; j<strs.length; j++){
                if(main[i] !== strs[j][i]){
                    return prefix;
                }
            }
            prefix += main[i];
        }
        return prefix;
    }
}
