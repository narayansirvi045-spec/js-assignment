// **Q10. Shopping Bill Calculation**

// A customer purchases:

// - Laptop = ₹45,000
// - Mouse = ₹500
// - Keyboard = ₹1,000

// Calculate:

// - Total Amount
// - Discount = 10% of Total Amount
// - Final Payable Amount

let laptop = 45000 ;
let mouse = 500 ;
let keyboard = 1000 ;

let total_amount = laptop + mouse + keyboard ;
let Discount = total_amount * (10/100) ;
let payable_amount = total_amount - Discount ;

console.log("Total Amount: ₹" + total_amount);
console.log("Discount: ₹" + Discount);
console.log("Payable Amount: ₹" + payable_amount);


