// Maximum Nesting Depth of the Parentheses
/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function(s) {
    let curr = 0, res = 0;

    for(let i = 0 ; i < s.length ; i++){
        if(s[i] === '(') res = Math.max(res,++curr);
        if(s[i] === ')') --curr;
    }

    return res;
};


console.log(maxDepth("(1+(2*3)+((8)/4))+1"));
