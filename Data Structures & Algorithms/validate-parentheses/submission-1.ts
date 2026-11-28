class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    // create the array to store open bracket
    // push open bracket like ( { [ into array
    // check the clost bracket and see the the last index is match open bracket
    // if yes, pop it out, if no retuen false
    // final return check if the new array length is true or false
    isValid(s: string): boolean {
        let newArray = [];
        for(let i=0; i<s.length; i++){
            if(s[i]==="(" || s[i]==="{" || s[i]==="["){
                newArray.push(s[i])
            }else if(s[i] === ")" && newArray[newArray.length-1]==="("){
                newArray.pop()
            }else if(s[i] === "}" && newArray[newArray.length-1]==="{"){
                newArray.pop()
            }else if(s[i] === "]" && newArray[newArray.length-1]==="["){
                newArray.pop()
            }else{
                return false;
            }
        }
        return newArray.length === 0;
    }
}
