import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FormService } from '../../services/form-service';
import { Country } from '../../common/country';
import { State } from '../../common/state';
import { EcommerceValidator } from '../../validators/ecommerce-validator';
import { CartService } from '../../services/cart-service';
import { CheckoutService } from '../../services/checkout-service';
import { Router } from '@angular/router';
import { Order } from '../../common/order';
import { OrderItem } from '../../common/order-item';
import { Purchase } from '../../common/purchase';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit{

  checkoutFormGroup!: FormGroup;

  totalQuantity: number = 0;
  totalPrice: number = 0.00;

  creditCardMonths: number[] = [];
  creditCardYears: number[] = [];

  countries: Country[] = [];

  shippingAddressStates: State[] = [];
  billingAddressStates: State[] = [];

  constructor(private formBuilder: FormBuilder,
              private formService: FormService,
              private cartService: CartService,
              private checkoutService: CheckoutService,
              private router: Router
  ) {}
  
  ngOnInit(): void {
    this.checkoutFormGroup = this.formBuilder.group({
      customer: this.formBuilder.group({
        firstName: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        lastName: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        email: new FormControl('', [Validators.required, Validators.email])
      }),
      shippingAddress: this.formBuilder.group({
        country: new FormControl('', [Validators.required]),
        street: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        city: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        state: new FormControl('', [Validators.required]),
        zipCode: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace])
      }),
      billingAddress: this.formBuilder.group({
        country: new FormControl('', [Validators.required]),
        street: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        city: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        state: new FormControl('', [Validators.required]),
        zipCode: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace])
      }),
      creditCard: this.formBuilder.group({
        cardType: new FormControl('', [Validators.required]),
        nameOnCard: new FormControl('', [Validators.required, Validators.minLength(2), EcommerceValidator.notOnlyWhitespace]),
        cardNumber: new FormControl('', [Validators.required, Validators.pattern('[0-9]{16}')]),
        securityCode: new FormControl('', [Validators.required, Validators.pattern('[0-9]{3}')]),
        expirationMonth: [''],
        expirationYear: ['']
      })
    });

    // Populate credit card months
    const startMonth = new Date().getMonth() + 1;
    console.log("startMonth : "+ startMonth);

    this.formService.getCreditCardMonths(startMonth).subscribe(
      data => {
        console.log("Retrived Credit Card Months: " + JSON.stringify(data));
        this.creditCardMonths = data;
      }
    );

    // Populate credit card years
    this.formService.getCreditCardYears().subscribe(
      data => {
        console.log("Retrived Credit Card Years: " + JSON.stringify(data));
        this.creditCardYears = data;
      }
    );
    
    // Populate countries
    this.formService.getCountries().subscribe(
      data => {
        console.log("Retrived countries: " + JSON.stringify(data));
        this.countries = data;

        // this.checkoutFormGroup.get('shippingAddress.country')?.setValue(this.countries[0]);
      }
    );

    this.reviewCartDetails();

  }

  reviewCartDetails() {

     //Subsscribe to the cart totalPrice
    this.cartService.totalPrice.subscribe(data => this.totalPrice = data);

    //Subsscribe to the cart totalQuantity
    this.cartService.totalQuantity.subscribe(data => this.totalQuantity = data);
  }

  onSubmit() {
    console.log("Handling the submit button");

    if(this.checkoutFormGroup.invalid) {
      this.checkoutFormGroup.markAllAsTouched();
      return;
    }

    // Set up order
    let order = new Order(this.totalQuantity, this.totalPrice);

    // Get cart items
    const cartItems = this.cartService.cartItems;

    // Create orderItems from cartItems
    // -long way
    /*
    let orderItems: OrderItem[] = [];
    for(let i = 0; i < cartItems.length; i++) {
      orderItems[i] = new OrderItem(cartItems[i]);
    }*/

    let orderItems: OrderItem[] = cartItems.map(tempCartItem => new OrderItem(tempCartItem));

    // Set up purchase
    let purchase = new Purchase();

    // Set up purchase - customer
    purchase.customer = this.checkoutFormGroup.controls['customer'].value;

    // Set up purchase - shippingAddress
    purchase.shippingAddress = this.checkoutFormGroup.controls['shippingAddress'].value;
    const shippingState: State = JSON.parse(JSON.stringify(purchase.shippingAddress.state));
    const shippingCountry: Country = JSON.parse(JSON.stringify(purchase.shippingAddress.country));
    purchase.shippingAddress.state = shippingState.name;
    purchase.shippingAddress.country = shippingCountry.name;


    // Set up purchase - billingAddress
    purchase.billingAddress = this.checkoutFormGroup.controls['billingAddress'].value;
    const billingState: State = JSON.parse(JSON.stringify(purchase.billingAddress.state));
    const billingCountry: Country = JSON.parse(JSON.stringify(purchase.billingAddress.country));
    purchase.billingAddress.state = billingState.name;
    purchase.billingAddress.country = billingCountry.name;

    // Set up purchase - order and orderItems
    purchase.order = order;
    purchase.orderItems = orderItems;

    // Call the REST API via the checkoutService
    this.checkoutService.placeOrder(purchase).subscribe(
      {
        next: response =>{
          alert(`Your order has been received.\nOrder Tracking Number: ${response.orderTrackingNumber}`);

          // Reset cart
          this.resetCart();
        },
        error: err => {
          alert(`There was an error while placing the order: ${err.message}`);
        }
      }
    );
    
  }

  resetCart() {
    // reset cart data
    this.cartService.cartItems = [];
    this.cartService.totalPrice.next(0);
    this.cartService.totalQuantity.next(0);

    //reset form data
    this.checkoutFormGroup.reset();

    // navigate back to products page
    this.router.navigateByUrl("/products");
  }

  copyShippingAddressToBillingAddress(event: Event) {
    
    const checkbox = event.target as HTMLInputElement;

    if(checkbox.checked) {
      this.checkoutFormGroup.controls['billingAddress'].setValue(this.checkoutFormGroup.controls['shippingAddress'].value);
      this.billingAddressStates = this.shippingAddressStates;
    } else {
      this.checkoutFormGroup.controls['billingAddress'].reset();
      this.billingAddressStates = [];
    }
  }

  handleMonthsAndYears() {

    const creditCardFormGroup = this.checkoutFormGroup.get('creditCard');

    const currentYear: number = new Date().getFullYear();
    const selectedYear: number = Number(creditCardFormGroup?.value.expirationYear);

    let startMonth: number;

    if(selectedYear === currentYear) {
      startMonth = new Date().getMonth() + 1;
    } else {
      startMonth = 1;
    }

    this.formService.getCreditCardMonths(startMonth).subscribe(
      data => {
        console.log("Retrieved credit card months: " + JSON.stringify(data));
        this.creditCardMonths = data;
      }
    );

  }

  getStates(formGroupName: string) {
    const formGroup = this.checkoutFormGroup.get(formGroupName);

    const countryCode = formGroup?.value.country.code;
    const countryName = formGroup?.value.country.name;

    console.log(`${formGroupName} country code: ${countryCode}`);
    console.log(`${formGroupName} country name: ${countryName}`);

    this.formService.getStates(countryCode).subscribe(
      data => {

        if(formGroupName === 'shippingAddress') {
          this.shippingAddressStates = data;
        } else {
          this.billingAddressStates = data;
        }

        // Select first item as default state
        formGroup?.get('state')?.setValue(data[0]);
      }
    );

  }

  get firstName() {return this.checkoutFormGroup.get('customer.firstName')!;}
  get lastName() {return this.checkoutFormGroup.get('customer.lastName')!;}
  get email() {return this.checkoutFormGroup.get('customer.email')!;}

  get shippingAddressCountry() {return this.checkoutFormGroup.get('shippingAddress.country')!;}
  get shippingAddressStreet() {return this.checkoutFormGroup.get('shippingAddress.street')!;}
  get shippingAddressCity() {return this.checkoutFormGroup.get('shippingAddress.city')!;}
  get shippingAddressState() {return this.checkoutFormGroup.get('shippingAddress.state')!;}
  get shippingAddressZipCode() {return this.checkoutFormGroup.get('shippingAddress.zipCode')!;}

  get billingAddressCountry() {return this.checkoutFormGroup.get('billingAddress.country')!;}
  get billingAddressStreet() {return this.checkoutFormGroup.get('billingAddress.street')!;}
  get billingAddressCity() {return this.checkoutFormGroup.get('billingAddress.city')!;}
  get billingAddressState() {return this.checkoutFormGroup.get('billingAddress.state')!;}
  get billingAddressZipCode() {return this.checkoutFormGroup.get('billingAddress.zipCode')!;}

  get cardType() {return this.checkoutFormGroup.get('creditCard.cardType')!;}
  get nameOnCard() {return this.checkoutFormGroup.get('creditCard.nameOnCard')!;}
  get cardNumber() {return this.checkoutFormGroup.get('creditCard.cardNumber')!;}
  get securityCode() {return this.checkoutFormGroup.get('creditCard.securityCode')!;}
  get expirationMonth() {return this.checkoutFormGroup.get('creditCard.expirationMonth')!;}
  get expirationYear() {return this.checkoutFormGroup.get('creditCard.expirationYear')!;}

}



