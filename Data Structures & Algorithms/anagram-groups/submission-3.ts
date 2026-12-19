class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        //create map
        //sort key, keep the value in correct key
        //return the value of those map
        const map = new Map<string, string[]>();

        for(let i = 0; i<strs.length; i++){
            let key = strs[i].split("").sort().join("");
            let value = strs[i];
            let arr = map.get(key) ?? [];
            arr.push(value)

            map.set(key, arr);
        }
    
        return [...map.values()];
    }
}
