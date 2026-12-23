// **Q13. Reverse a Two-Digit Number**

// Create a variable `number = 45` and reverse the number using arithmetic operators.

// Expected Output: `54`

let number = 45 ;
let first_digit =  number % 10 ; // first digit of new number
let second_digit = (number - (first_digit)) / 10 ; // second digit of new number

console.log(first_digit*10 + second_digit);
