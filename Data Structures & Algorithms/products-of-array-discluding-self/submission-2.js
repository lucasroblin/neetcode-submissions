class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = []
        for(let num = 0; num<nums.length; num++){
            let product = 1
            for(let index = 0; index < nums.length; index++){
                if(index === num){
                        continue
                    }
                product = product * nums[index]
            }
            result.push(product)
        }
        return result
    }
}
