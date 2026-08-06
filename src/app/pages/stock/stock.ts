import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';

import { BreadcrumbsComponent, BreadcrumbItem } from '../../components/shared/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-stock',
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, BreadcrumbsComponent],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})
export class StockComponent {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', url: '/' },
    { label: 'Estoque' },
  ];

  displayedColumns = ['name', 'quantity', 'unitValue', 'totalValue', 'actions'];
  searchTerm = '';

  products = [
    { name: 'Notebook Dell', quantity: 12, unitValue: 4999, totalValue: 59988 },
    { name: 'Mouse Logitech', quantity: 45, unitValue: 129.9, totalValue: 5854.5 },
    { name: 'Teclado Mecânico', quantity: 23, unitValue: 349.9, totalValue: 8047.7 },
  ];

  get filteredProducts() {
    const term = this.searchTerm.toLowerCase();
    return this.products.filter((product) => product.name.toLowerCase().includes(term));
  }
}
