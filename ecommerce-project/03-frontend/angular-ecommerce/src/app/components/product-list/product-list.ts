import { Component, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Product } from '../../common/product';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { CartItem } from '../../common/cart-item';

@Component({
  selector: 'app-product-list',
  standalone: false,
  // templateUrl: './product-list.html',
  // templateUrl: './product-list-table.html',
  templateUrl: './product-list-grid.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  
  products = signal<Product[]>([]); 
  currentCategoryId = signal<number>(1);
  previousCategoryId = signal<number>(1);
  searchMode: boolean = false;

  //Properties for pagination
  thePageNumber: number = 1;
  thePageSize: number = 5;
  theTotalElements: number =0;

  previousKeyword: string = "";

  constructor(private productService: ProductService,
              private cartService: CartService,
              private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => {
      this.listProducts();
    }); 
  }


  listProducts() {

    this.searchMode = this.route.snapshot.paramMap.has('keyword');

    if (this.searchMode) {
      this.handleSearchProducts();
    }
    else {
      this.handleListProducts();
    }
    
  }
  
  handleListProducts() {

    // check if "id" parameter is available
    const hasCategoryId: boolean = this.route.snapshot.paramMap.has('id');

    if (hasCategoryId) {
      // get the "id" param string. convert string to a number using the "+" symbol
      this.currentCategoryId.set(+this.route.snapshot.paramMap.get('id')!);
    }
    else {
      // not category id available ... default to category id 1
      this.currentCategoryId.set(1);
    }

    //If we have different categoryId than previous then rest pageNumber to 1
    if(this.previousCategoryId() != this.currentCategoryId()) {
      this.thePageNumber = 1;
    }

    this.previousCategoryId.set(this.currentCategoryId());

    console.log(`currentCategoryId = ${this.currentCategoryId()}, pageNumber = ${this.thePageNumber}`);

    this.productService.getProductListPaginate(this.thePageNumber - 1, 
                                               this.thePageSize, 
                                               this.currentCategoryId()).subscribe(this.processResult());
  }

  handleSearchProducts() {
    
    const theKeyword: string = this.route.snapshot.paramMap.get('keyword')!;

    // if we have differnt keyword than previous then set pageNumber to 1
    if(this.previousKeyword != theKeyword) {
      this.thePageNumber = 1;
    }

    this.previousKeyword = theKeyword;

    console.log(`keyword = ${theKeyword}, pageNumber = ${this.thePageNumber}`);

    this.productService.searchProductsPaginate(this.thePageNumber - 1,
                                              this.thePageSize,
                                              theKeyword).subscribe(this.processResult());
  }

  processResult() {
    return (data: any) => {
          this.products.set(data._embedded.products);
          this.thePageNumber = data.page.number + 1;
          this.thePageSize = data.page.size;
          this.theTotalElements = data.page.totalElements
    }
  }

  updatePageSize(pageSize: String) {
    this.thePageSize = +pageSize;
    this.thePageNumber = 1;
    this.listProducts();
  }
  
  addToCart(theProduct: Product) {
    
    console.log(`Adding to cart: ${theProduct.name} and price is ${theProduct.unitPrice}`);

    const theCartItem = new CartItem(theProduct);

    this.cartService.addToCart(theCartItem);
  }
}
