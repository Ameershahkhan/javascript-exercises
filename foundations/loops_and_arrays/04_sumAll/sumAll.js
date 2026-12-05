const sumAll = function(num1, num2) {
    if(
        num1 < 0 || typeof num1 !== "number" || 
        num2 < 0 || typeof num2 !== "number" ||
        num1 % 1 !== 0 || num2 % 1 !== 0
    ){
        return "ERROR"
    }

    // determine the smaller and bigger value
    let smaller = num1 < num2 ? num1 : num2;
    let bigger = num2 > num1 ? num2 : num1;
    let sum = 0;
    for (let i = smaller; i <= bigger; i++){
        sum += i;
    }
    return sum;
};

// Do not edit below this line
module.exports = sumAll;

console.log(typeof 3 === "number");