import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';

import { BreadcrumbsComponent, BreadcrumbItem } from '../../../components/shared/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-products-list',
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, RouterLink, BreadcrumbsComponent],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsListComponent {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', url: '/' },
    { label: 'Produtos' },
  ];

  displayedColumns = ['name', 'price', 'quantity', 'status', 'actions'];
  searchTerm = '';

  products = [
    { name: 'Notebook Dell', price: 'R$ 4.999,00', quantity: 12, status: 'Em estoque' },
    { name: 'Mouse Logitech', price: 'R$ 129,90', quantity: 45, status: 'Em estoque' },
    { name: 'Teclado Mecânico', price: 'R$ 349,90', quantity: 3, status: 'Poucas unidades' },
    { name: 'Monitor 27"', price: 'R$ 899,00', quantity: 0, status: 'Sem estoque' },
  ];

  get filteredProducts() {
    const term = this.searchTerm.toLowerCase();
    return this.products.filter((product) =>
      product.name.toLowerCase().includes(term) || product.status.toLowerCase().includes(term)
    );
  }
}
