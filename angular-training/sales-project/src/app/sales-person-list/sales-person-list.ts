import { Component } from '@angular/core';
import { SalesPerson } from './sales-person';

@Component({
  selector: 'app-sales-person-list',
  standalone: false,
  templateUrl: './sales-person-list-bootstrap.html',
  styleUrl: './sales-person-list.css',
})
export class SalesPersonList {

  salesPersonList : SalesPerson[] = [
    new SalesPerson('John', 'Doe', 'john.doe@example.com', 100000),
    new SalesPerson('Jane', 'Smith', 'jane.smith@example.com', 150000),
    new SalesPerson('Bob', 'Johnson', 'bob.johnson@example.com', 200000),
    new SalesPerson('Alice', 'Williams', 'alice.williams@example.com', 250000),
    new SalesPerson('Charlie', 'Brown', 'charlie.brown@example.com', 300000)
  ];

}
