class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const par = {")": "(" , "}":"{", "]":"["}
        if (s.length === 1){
            return false
        }
        const stack = []
        for(const char of s){
            if(!par[char]){
                stack.push(char)
            } else {
                console.log(stack.at(-1), par[char])
                if(stack.at(-1) !== par[char]){
                    return false
                }
                stack.pop()
            }
        }
        return stack.length === 0
    }
}
