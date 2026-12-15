//2 pointers
class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buy = 0
        let sell = buy+1
        let max = 0 
        while(sell < prices.length){
            const profit = prices[sell] - prices[buy]
            if(profit > max){
                max = profit
            }
            if(prices[sell]<prices[buy]){
                buy = sell
            }
            sell++
        }
         return max
    }
}
