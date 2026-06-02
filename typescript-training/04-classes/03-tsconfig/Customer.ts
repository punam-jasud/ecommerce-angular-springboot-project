class Customer {
    
    private _firstName: string;
    private _lastName: string;

    constructor(firstName: string = "", lastName: string = "") {
        this._firstName = firstName;
        this._lastName = lastName;
    }

    public get firstName(): string {
        return this._firstName;
    }

    public set firstName(firstName: string) {
        this._firstName = firstName;
    }

    public get lastName(): string {
        return this._lastName;
    }

    public set lastName(lastName: string) {
        this._lastName = lastName;
    }   

}

// Let's create an instance of the Customer class
let customerObj = new Customer("John", "Doe");

console.log(customerObj.firstName); // Output: John
console.log(customerObj.lastName);  // Output: Doe

