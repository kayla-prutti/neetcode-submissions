class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        //replace all non-alphabet (including space) with ""
        //make it to lower case
        //split to array, reverst, join
        // compare original and new string
        const ogStr = s.replace(/[^a-zA-Z0-9]/g,"").toLowerCase();
        const newStr = ogStr.split("").reverse().join("");

        if(ogStr === newStr){
            return true;
        }else{
            return false;
        }
    }
}
