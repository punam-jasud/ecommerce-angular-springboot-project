let found:boolean = true;
let grade:number = 88.6;
let firstName:string = "John";
let lastName:string = 'Doe';

console.log(found);
console.log("The grade is: " + grade);
console.log("Hi " + firstName + " " + lastName);

//let's break it
// found = "yes"; // Error: Type 'string' is not assignable to type 'boolean'.
// grade = "A"; // Error: Type 'string' is not assignable to type 'number'.
// firstName = 123; // Error: Type 'number' is not assignable to type 'string'.

//use template literals for better string concatenation
console.log(`Hi ${firstName} ${lastName}`);