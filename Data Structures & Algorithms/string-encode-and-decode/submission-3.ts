class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        // loop through string
        // add number of word length with #
        // put each encode word into encode string
        let encode = "";
        for(let i = 0; i<strs.length; i++){
            let encodeString = `${strs[i].length}#${strs[i]}`
            encode += encodeString;
        }

        return encode;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        // goal: try to find the words in string
        // find the length of the word to retrive the the each word 
        // use while loop to get the value of length when meet "#"
        // once getting the word put it in array to return
        const decode = [];
        let wordLength = '';

        for(let i=0; i<str.length; i++){
            while(str[i] !== "#"){
                wordLength += str[i]
                i++;
            }
            i++; // skip"#"
            let word = str.slice(i, i + Number(wordLength)); // "4#love3#cat" // slice(2,2+4)
            decode.push(word);

            i += Number(wordLength) -1; 
            wordLength = "";
        }

        return decode;
    }
}
