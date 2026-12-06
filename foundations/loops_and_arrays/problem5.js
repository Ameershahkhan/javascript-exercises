// 1

function sumArray(array){
    if(!array) return null;
    let sum = 0;
    for(let num of array){
        sum += num;
    }
    return sum;
}


// 2
function findLargest(array){
    if(!array){
        return null;
    }
    // let the first item of the array is largest
    let currentMax = array[0];
    // iterate over the array
    for(const num of array){
        // if the num is greater than the current max change it with that
        if(num > currentMax){
            currentMax = num;
        }
    }
    return currentMax;
}

// 3
function fizzBuzz(){
    let num = 1;
    while (num <= 20){
        if (num % 3 === 0 && num % 5 === 0){
            console.log("FizzBuzz");
        }else if(num % 3 === 0){
            console.log("Fizz");
        }else if(num % 5 === 0){
            console.log("Buzz");
        }else{
            console.log(num);
        }
        
        num++;
    }
}

// 4

function reverseArray(array){
    if(!array) return null;

    let reversedArray = [];
    for (let i = array.length - 1; i >= 0; i--){
        reversedArray.push(array[i]);
    }
    return reversedArray;
}

// 

function removeDuplicate(array){
    if(!array) return null;
    
    let uniqueArray = [];
    for (const item of array){
        if(uniqueArray.includes(item)){
            continue;
        }
        uniqueArray.push(item);
    }

    return uniqueArray;
}


console.log(sumArray([1,2,3,4,5]));
console.log(removeDuplicate([1,2,2,3,4,5,5,6]));
console.log(reverseArray([1,2,3,4,5]));
fizzBuzz();
console.log(findLargest([1,2,3,4,5]));