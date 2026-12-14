class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        // create Map outside the loop
        const map = new Map<string, string[]>();
        // loop through each string
        for(let i = 0; i<strs.length; i++){
            // sort the charactor to create the key
            let key = strs[i].split("").sort().join("");
            const arr = map.get(key) ?? []
            arr.push(strs[i]);
            map.set(key, arr)  
        }
        const group = [];
        for(const list of map.values()){
            group.push(list)
        }
        return group;
    }
}
