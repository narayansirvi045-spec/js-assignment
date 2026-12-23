// **Q14. Convert Seconds into Hours, Minutes & Seconds**

// Create a variable `totalSeconds = 7385`.

// Calculate:

// - Hours
// - Remaining Minutes
// - Remaining Seconds

let totalSeconds = 7385 ;
let hours = (totalSeconds - (totalSeconds % 3600))/3600 ; // 1 hours in 3600 secounds 

let Remainingseconds = totalSeconds % 3600 ; 

let Minutes = (Remainingseconds - (Remainingseconds % 60)) /  60 ;

let secounds = Remainingseconds % 60 ;
 
console.log("Hours: " + hours);
console.log("Minutes: " + Minutes);
console.log("Secounds: " + secounds);


