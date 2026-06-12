import { Component, OnInit, signal } from '@angular/core';
import { ProductCategory } from '../../common/product-category';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-category-menu',
  standalone: false,
  templateUrl: './product-category-menu.html',
  styleUrl: './product-category-menu.css',
})
export class ProductCategoryMenu implements OnInit {

  productCategories = signal<ProductCategory[]>([]);

  constructor(private productService: ProductService) { }
  
  ngOnInit(): void {
    this.listProductCategories();
  }

  listProductCategories(): void {
    this.productService.getProductCategories().subscribe({
      next: (data: ProductCategory[]) => {
        console.log('Product categories loaded:', data);
        this.productCategories.set(data);
      }
    });
  }



}
