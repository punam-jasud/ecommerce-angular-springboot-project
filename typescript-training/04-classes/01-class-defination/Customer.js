"use strict";
class Customer {
    firstName;
    lastName;
    constructor(firstName = "", lastName = "") {
        this.firstName = firstName;
        this.lastName = lastName;
    }
}
// Let's create an instance of the Customer class
let customerObj = new Customer("John", "Doe");
console.log(customerObj.firstName); // Output: John
console.log(customerObj.lastName); // Output: Doe
