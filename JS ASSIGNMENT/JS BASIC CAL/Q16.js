// **Q16. Restaurant Food Bill**

// A customer orders:

// - Pizza = ₹250
// - Burger = ₹120
// - Sandwich = ₹100
// - Cold Drink = ₹50

// Calculate:

// - Total Food Bill
// - GST = 5%
// - Final Bill Amount

let pizza = 250 ;
let burger = 120 ;
let sandwich = 100 ;
let cold_drink = 50 ;

let total_food_bill = pizza + burger + sandwich + cold_drink ;
let GST =  total_food_bill * (5/100) ;
let final_bill_amount = total_food_bill + GST ;

console.log("Total Food Bill : ₹" + total_food_bill);
console.log("GST : ₹" + GST );
console.log("Final Bill Amount : ₹" + final_bill_amount);

 
