// **Q20. Travel Expense Calculator**

// A person travels 350 km by car.

// Given:

// - Total Distance = 350 km
// - Mileage = 15 km per litre
// - Petrol Price = ₹105 per litre
// - Food Expense = ₹500
// - Toll Expense = ₹300

// Calculate:

// - Total Petrol Required
// - Total Petrol Cost
// - Total Travel Expense

let total_distance = 350 ; 
let Mileage = 15 ;
let petrol_price = 105 ;
let food_expense = 500 ;
let toll_expense = 300 ;

// calculation

let total_petrol_required = total_distance / Mileage ;

let total_petrol_cost = total_petrol_required * petrol_price ;

let total_travel_expense = total_petrol_cost + toll_expense + food_expense ;



console.log("Total Petrol Required : " + total_petrol_required + " litre");

console.log("Total Petrol Cost : ₹" + total_petrol_cost );

console.log("Total Travel Expense : ₹" + total_travel_expense );

