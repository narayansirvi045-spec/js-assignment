// **Q18. Employee Monthly Salary & Yearly Package**

// An employee receives:

// - Basic Salary = ₹30,000
// - Bonus = ₹5,000 per month
// - Allowance = ₹3,000 per month

// Calculate:

// - Monthly Gross Salary
// - Yearly Salary
// - Yearly CTC

let basic_salary = 30000 ;
let bonus = 5000 ;
let allowance = 3000 ;

let month_gross_salary = basic_salary + bonus + allowance ;
let yearly_salary = basic_salary * 12 ;
let yearly_CTC = month_gross_salary * 12 ;

console.log("Month Gross Salary: ₹" + month_gross_salary);
console.log("Yearly Salary: ₹" + yearly_salary);
console.log("Yearly CTC: ₹" + yearly_CTC);

