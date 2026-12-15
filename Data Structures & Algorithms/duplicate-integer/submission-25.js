class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniqueNumber = new Set()
        for(const num of nums){
            if(uniqueNumber.has(num)){
                return true
            } else {
                uniqueNumber.add(num)
            }
        }
        return false
    }
}
