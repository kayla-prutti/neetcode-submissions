class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encode = '';

        for(let i=0; i<strs.length; i++){
            let length = strs[i].length;
            let encodeStr = `${length}#${strs[i]}`
            encode += encodeStr;
        }
        return encode;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        // loop through str
        // find the length of encode word
        // put the decode word into array of decode
        // return decode array
        const decode = [];
        let length = '';

        for(let i=0; i<str.length; i++){
            while(str[i] !== "#"){
                length += str[i];
                i++;
            }
            // skip "#"
            i++;
            let word = str.slice(i , i + Number(length));
            decode.push(word);
            // reset position;
            i += Number(length) - 1;
            length = "";
        }

        return decode;
    }
}
