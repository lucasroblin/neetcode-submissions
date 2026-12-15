class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let max = 0
        for(let buy = 0; buy < prices.length-1; buy++){
            for(let sell = buy+1; sell < prices.length; sell++){
                const profit = prices[sell] - prices[buy]
                if(profit > max){
                    max = profit
                }
            }
        }
        return max
    }
}
