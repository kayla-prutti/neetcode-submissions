class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        // initail newArray
        // initail the maxNum
        // outer and inner loop
        // check inner loop if its value greater than outer index
        // when found, put that in newArray
        // when get to last index of outer loop, psuh -1 to new array
        let newArray = [];
        for(let i=0; i<arr.length; i++ ){
            let maxNum = arr[i+1];
            if(i === arr.length-1){
                maxNum = -1;
            }
            for(let j=i+1; j<arr.length; j++){
                if(arr[j] > maxNum){
                    maxNum = arr[j]
                }
            }
            newArray.push(maxNum);
        }
        return newArray;
    }
}
