class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */

    // goal return string for encode and decode
    // encode by adding adding number of string in array with #
    // decode by remove those number and # afterwaerd with white space

    // loop through strs
    // set decode with number and # place it in front of the string
    // keep adding new decode streing to return string
    encode(strs: string[]): string {
        let encode = '';

        for(let i=0; i<strs.length; i++){
            let countString = strs[i].length;
            let encodeStr = `${countString}#${strs[i]}`
            encode += encodeStr;
        }
        return encode;
    }
    
    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        // get the str from decode string
        // find the length of each string and slice that str and put it into new string
        let decode = [];
        let length = '';

        for(let i=0; i<str.length; i++){
            while(str[i] !== "#"){
                length += str[i];
                i++;
            }  
            // skip# 
            i++
            let word = str.slice(i, i + Number(length));
            decode.push(word);  

            // reset i
            i += Number(length)-1;
            length = '';
        }
        return decode;
    }
}
