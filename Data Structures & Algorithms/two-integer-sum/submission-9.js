class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numbers = new Map()
        for(const num = 0; num < nums.length; num++){ 
            const complement = target - nums[num]
            if(numbers.has(complement)){
                return [numbers.get(complement), num]
            }
            numbers.set(nums[num], num)
        }
}
}
