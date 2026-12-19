class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        //check the length;
        //create map
        //loop and store s in map
        //chek if t exist in s map and count down, if reach 0, take it off
        //return true if all item match in s map
        
        if(s.length !== t.length) return false;

        const map = new Map<string, number>();
        for(let i=0; i<s.length; i++){
            map.set(s[i], (map.get(s[i]) ?? 0 ) + 1);
        }

        for (const values of t){
            if(map.has(values)){
                map.set(values, (map.get(values) ?? 0) -1)
                if(map.get(values) === 0){
                    map.delete(values)
                }
            }else{
                return false;
            }
        }
        return true;
    }
}
