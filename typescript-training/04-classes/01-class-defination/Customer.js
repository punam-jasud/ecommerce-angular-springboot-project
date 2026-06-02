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
let customer = new Customer("John", "Doe");
console.log(customer.firstName); // Output: John
console.log(customer.lastName); // Output: Doe
