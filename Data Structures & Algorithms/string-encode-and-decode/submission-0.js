class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encoded = ""
        for(const str of strs){
            const len = str.length
            encoded += `${len}-${str}`
        }
        return encoded
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str.length === 0){
            return str
        }
        const final = []
        let left = 0
        let right = 1
        while(left < str.length){
            if(str[right] !== "-"){
                right++
            } else if(str[right] === "-"){
                const length = Number(str.slice(left,right))
                final.push(str.slice(right+1,right+length+1))
                console.log(final)
                left = right+length+1
                right = left+1
            }
        }
        return final
    }
}
