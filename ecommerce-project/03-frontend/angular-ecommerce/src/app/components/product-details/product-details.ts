import { Component, OnInit, signal } from '@angular/core';
import { Product } from '../../common/product';
import { ProductService } from '../../services/product-service';
import { ActivatedRoute } from '@angular/router';
import { CartItem } from '../../common/cart-item';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  product = signal<Product | null>(null);

  constructor(private productService: ProductService, 
              private cartService: CartService,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {

    this.route.paramMap.subscribe(() => {
      this.handleProductDetails();
    });

  }

  handleProductDetails() {

    // get the "id" param string. convert string to a number using the "+" symbol
    const theProductId: number = +this.route.snapshot.paramMap.get('id')!;

    this.productService.getProduct(theProductId).subscribe({
      next: (product: Product) => {
        console.log('Product details loaded:', product);
        this.product.set(product);
      }
    });

  }

  addToCart() {

    if(this.product() == null) {
      return;
    }

    console.log(`Adding to cart: ${this.product()?.name} and price is ${this.product()?.unitPrice}`);
    
    const theCartItem = new CartItem(this.product()!);
    
    this.cartService.addToCart(theCartItem);
  }


}
