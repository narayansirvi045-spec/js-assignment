// **Q12. Find the First Digit of a 3-Digit Number**

// Create a variable `number = 567`. Find its first digit using mathematical operators.

// Expected Output: `5` 

let number = 567 ;
let first_digit = (number - (number % 100)) / 100 ;

console.log(first_digit);
