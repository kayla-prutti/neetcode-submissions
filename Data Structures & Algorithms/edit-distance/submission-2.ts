class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1: string, word2: string): number {
        const word1Length = word1.length;
        const word2Length = word2.length;

        // step 1: create 2D array
        const editDistance = Array.from(
            {length: word1Length + 1},
            ()=> Array(word2Length + 1).fill(0)
        );

        // step 2: initial the first column
        for(let i=0; i<=word1Length; i++){
            editDistance[i][0] = i;
        }

        // step 3: initail the first row
        for(let j=0; j<=word2Length; j++){
            editDistance[0][j] = j;
        }

        // step 4: compare characters
        for(let i=1; i<=word1Length; i++){
            for(let j=1; j<=word2Length; j++){
                if(word1[i-1] ===word2[j-1]){
                    // characters match
                    editDistance[i][j] = editDistance[i-1][j-1];
                }else{
                    // characters differ
                    editDistance[i][j] = 1+ Math.min(
                        editDistance[i-1][j], // Delete
                        editDistance[i][j-1], // Insert
                        editDistance[i-1][j-1] // Replace
                    )
                }
            }
        }
        // step 5: return the bottom-right cell
        return editDistance[word1Length][word2Length];
    }
}
