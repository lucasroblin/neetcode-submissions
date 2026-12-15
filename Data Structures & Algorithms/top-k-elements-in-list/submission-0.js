class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        if(nums.length === 1){
            return nums
        }
        const freq = new Map()
        for(const num of nums){
            if(!freq.has(num)){
                freq.set(num,1)
            } else {
                freq.set(num, freq.get(num)+1)
            }
        }
        let top = k
        let answer = []
        while(top>0){
            let maxFrequency = 0
            let maxKey
            for(const [key, frequency] of freq){
                if(frequency > maxFrequency){
                    maxFrequency = frequency
                    maxKey = key
                }
            }
            answer.push(maxKey)
            freq.delete(maxKey)
            top--
        }
        return answer
    }
}
