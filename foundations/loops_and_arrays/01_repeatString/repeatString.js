const repeatString = function(str,num) {
    if(num < 0) return "ERROR";
    let repeatStr = "";
    for(let i = 0; i < num; i++){
        let copyStr = str.slice();
        repeatStr += copyStr;
    }
    return repeatStr;
};

// Do not edit below this line
module.exports = repeatString;
