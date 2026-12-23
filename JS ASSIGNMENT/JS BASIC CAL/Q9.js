// **Q9. Employee Salary Calculation**

// An employee has the following salary details:

// - Basic Salary = ₹25,000
// - HRA = 20% of Basic Salary
// - DA = 10% of Basic Salary
// - PF = 12% of Basic Salary

// Calculate:

// - HRA Amount
// - DA Amount
// - PF Amount
// - Gross Salary
// - Net Salary

// Formula:

// - Gross Salary = Basic + HRA + DA
// - Net Salary = Gross Salary - PF


// Employee salary Calculation

// basic

let basic_salary = 25000 ;
let HRA_amount = basic_salary * (20/100) ; // hra = 20% of basic salary
let DA_amount = basic_salary * (10/100) ; // DA = 10% of basic salary
let PF_amount = basic_salary * (12/100) ; // PF = 12% of basic salary

let Gross_salary = basic_salary + HRA_amount + DA_amount ;

let Net_salary = Gross_salary - PF_amount ;


console.log("HRA AMOUNT : ₹" + (HRA_amount) ) ;
console.log("DA AMOUNT : ₹" + (DA_amount ));
console.log("PF AMOUNT : ₹" + (PF_amount));
console.log("NET Salary : ₹"+(Net_salary ) );
console.log("Gross Salary : ₹"+ (Gross_salary)) ;


