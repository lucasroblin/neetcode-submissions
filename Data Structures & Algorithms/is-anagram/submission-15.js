class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false
        }
        const sSplit = s.split("")
        const tSplit = t.split("")
        
        const sMap = new Map()
        const tMap = new Map()

        for(const letter of sSplit){
            if(sMap.has(letter)){
                sMap.set(letter, sMap.get(letter)+1)
            } else {
                sMap.set(letter, 1)
            }
        }
        for(const letter of tSplit){
            if(tMap.has(letter)){
                tMap.set(letter, tMap.get(letter)+1)
            } else {
                tMap.set(letter, 1)
            }
        }
        for(const key of sMap.keys()){
            if(tMap.has(key) && tMap.get(key) === sMap.get(key)){
                continue
            } else {
                return false
            }
        }
        return true
        
    }
}
