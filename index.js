// Calculate average of array
const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;

// Test it
console.log(mean([1, 2, 3, 4, 5])); // Output: 3


// Calculate variance (spread of data)
const variance = arr => {
    const m = arr.reduce((a, b) => a + b) / arr.length;
    return arr.reduce((sum, x) => sum + (x - m) ** 2, 0) / arr.length;
};

console.log(variance([2, 4, 6, 8, 10])); // Output: 8 



// Calculate the average of the two number 
const calAvg= function(a , b ){
    c = a+b ;
    return c/2 ;
 }
 console.log(calAvg(4 , 4 ));