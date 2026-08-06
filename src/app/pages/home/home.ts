import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { BreadcrumbsComponent, BreadcrumbItem } from '../../components/shared/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-home',
  imports: [CommonModule, MatCardModule, MatIconModule, BreadcrumbsComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  breadcrumbItems: BreadcrumbItem[] = [{ label: 'Home' }];

  totalProducts = 14;
  totalInStock = 128;
  totalOutOfStock = 3;

  topProducts = [
    { name: 'Mouse Logitech', sold: 42 },
    { name: 'Teclado Mecânico', sold: 31 },
    { name: 'Notebook Dell', sold: 26 },
  ];

  recentProducts = [
    { name: 'Caixa de Som', date: 'Hoje' },
    { name: 'Monitor 27"', date: 'Ontem' },
    { name: 'Câmera Web', date: '2 dias atrás' },
  ];
}
