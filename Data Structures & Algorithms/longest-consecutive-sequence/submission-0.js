class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numbers = new Set(nums)
        let longest = 0
        for(let num of numbers){
            if(!numbers.has(num-1)){
                let current = num
                while(numbers.has(current)){
                    current++
                }
                if(longest < current-num){
                    longest = current-num
                }
            }
        }
        return longest
    }
}
