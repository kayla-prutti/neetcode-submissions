class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encode = '';
        for(let i=0; i<strs.length; i++){
            const strLength = strs[i].length;
            encode +=  `${strLength}#${strs[i]}`
        }
        return encode;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        // initail decode array
        // find the length
        // slice that word form length
        // store word in decode array
        const decode = [];

        let i = 0;
        while(i<str.length){
            let j = i;
                while(str[j] !== "#"){
                j++;
            }
            const wordLength = Number(str.slice(i,j)); // expected something like 12
            const word = str.slice(j+1, j+1 + wordLength);
            decode.push(word);
            i = j+1 +wordLength;
        }

        return decode;
    } 
}
