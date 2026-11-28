class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // initail max profit
        // loop for outer and inner
        // check if i < j, if yes, subtract j-i
        // compare subtract value with max profit
        // if value more than max profit, store value to max profit

        // Complexity
        // * Time: O(n²) because of nested loops.
        // * Space: O(1) because you’re only storing variables.
        let maxProfit = 0;
        for(let i=0; i<prices.length; i++){
            for(let j=i+1; j<prices.length; j++){
                if(prices[j]>prices[i]){
                    const newProfit = prices[j]-prices[i];
                    if(newProfit > maxProfit){
                        maxProfit = newProfit;
                    }
                }
            }
        }
        return maxProfit
    }
}
