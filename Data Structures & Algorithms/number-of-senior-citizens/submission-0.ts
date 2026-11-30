class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details: string[]): number {
        // Create iniatial for counter
        // loop through the array of details
        // in each index, use slice to check index 12 and 13 to get the age
        // change those 2 to number and check if it more than 60
        // if yes, update the counter
        let counter = 0;
        for(let i=0; i<details.length; i++){
            const age = Number(details[i].slice(11,13))
            console.log(age)
            if(age > 60){
                counter++;
            }
        }
        return counter;
    }
}
