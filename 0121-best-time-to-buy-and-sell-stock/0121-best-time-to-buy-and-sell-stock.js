/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minPrice = prices[0];
    let best = 0; //지금까지 가장 큰 이익

    for(let i = 0; i < prices.length; i++){
        let profit = prices[i] - minPrice; //오늘 팔면 얻는 이익
        
        if(profit > best){
            best = profit
        }

        if(prices[i] < minPrice){
            minPrice = prices[i];
        }
    }

    return best
};