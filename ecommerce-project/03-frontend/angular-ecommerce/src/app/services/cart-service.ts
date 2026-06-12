import { Injectable } from '@angular/core';
import { CartItem } from '../common/cart-item';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  
  cartItems: CartItem[] = [];

  totalPrice: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  totalQuantity: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  

  addToCart(theCartItem: CartItem) {

    //Check if item already exists in the cart

    let existingCartItem: CartItem | undefined = undefined;

    if(this.cartItems.length > 0) {

      existingCartItem = this.cartItems.find(tempCartItem => tempCartItem.id === theCartItem.id);

    }
    
    // If item already exists in the cart
    if(existingCartItem != undefined) {
      //Just increment the quantity
      existingCartItem.quantity++;
    } else {
      // Add new item in the cart
      this.cartItems.push(theCartItem); 
    }
    
    //compute the cart price and total quantity
    this.computeCartTotals();

  }

  decrementQuantity(theCartItem: CartItem) {
    
    theCartItem.quantity--;

    if(theCartItem.quantity === 0) {
      this.remove(theCartItem);
    } else {
      this.computeCartTotals();
    }

  }
  remove(theCartItem: CartItem) {
    
    // Get the index of the item from the array
    const itemIndex = this.cartItems.findIndex(tempCartItem => tempCartItem.id == theCartItem.id);

    // If found remove the item from the array at given index
    if(itemIndex > -1) {
      this.cartItems.splice(itemIndex, 1);
      this.computeCartTotals();
    }


  }


  computeCartTotals() {

    let totalPriceValue: number = 0;
    let totalQuantityValue: number = 0;

    for(let currentCartItem of this.cartItems) {
      totalPriceValue += currentCartItem.quantity * currentCartItem.unitPrice;
      totalQuantityValue += currentCartItem.quantity;
    }

    //Publish the new values...all subscribers will receive these new values
    this.totalPrice.next(totalPriceValue);
    this.totalQuantity.next(totalQuantityValue);

    this.logCartData(totalPriceValue, totalQuantityValue);
  }

  logCartData(totalPriceValue: number, totalQuantityValue: number) {

    console.log("Contents of cart : ")
    for(let cartItem of this.cartItems) {
      const itemTotalPrice = cartItem.quantity * cartItem.unitPrice;
      console.log(`name: ${cartItem.name}, quantity: ${cartItem.quantity}, unitPrice=${cartItem.unitPrice}, itemTotalPrice: ${itemTotalPrice}`);
    }

    console.log(`totalPrice: ${totalPriceValue.toFixed(2)}, totalQuantity: ${totalQuantityValue}`);
    console.log("-----");
  }
}
