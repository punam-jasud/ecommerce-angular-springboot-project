"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    _firstName;
    _lastName;
    constructor(firstName = "", lastName = "") {
        this._firstName = firstName;
        this._lastName = lastName;
    }
    get firstName() {
        return this._firstName;
    }
    set firstName(firstName) {
        this._firstName = firstName;
    }
    get lastName() {
        return this._lastName;
    }
    set lastName(lastName) {
        this._lastName = lastName;
    }
}
// Let's create an instance of the Customer class
let customerObj = new Customer("John", "Doe");
console.log(customerObj.firstName); // Output: John
console.log(customerObj.lastName); // Output: Doe
