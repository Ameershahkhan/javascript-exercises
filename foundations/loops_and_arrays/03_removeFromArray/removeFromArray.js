const removeFromArray = function(array, ...args) {
    let unwantedItems = [...args];
    return array.filter((item) => {
        return !unwantedItems.includes(item);
    });
};

// Do not edit below this line

removeFromArray([1,2,3],2,2,2,2);
module.exports = removeFromArray;
