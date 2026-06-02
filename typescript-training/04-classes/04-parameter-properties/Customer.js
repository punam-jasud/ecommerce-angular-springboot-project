"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    _firstName;
    _lastName;
    constructor(_firstName, _lastName) {
        this._firstName = _firstName;
        this._lastName = _lastName;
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
let myCustomer = new Customer("Martin", "Dixin");
console.log(myCustomer.firstName); // Output: Martin
console.log(myCustomer.lastName); // Output: Dixin
