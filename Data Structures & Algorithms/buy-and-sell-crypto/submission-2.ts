class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // use sliding window
        // left side is buying
        // right side is selling
        // find value of benefit (right - left)
        // store maxProfit conpare with current profit
        let maxProfit = 0;
        let profit = 0;

        let left = 0;

        for(let right=1; right<prices.length; right++){
            if(prices[right] < prices[left]){
                left = right;
            }else{
                profit = prices[right] - prices[left];
                maxProfit = Math.max(profit, maxProfit);
                console.log(profit);
                console.log(maxProfit);
            }
        }
        return maxProfit;
    }
}
