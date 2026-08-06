import { Routes } from '@angular/router';
import { LayoutComponent } from './components/template/layout/layout';
import { HomeComponent } from './pages/home/home';
import { ProductFormComponent } from './pages/products/product-form/product-form';
import { ProductsListComponent } from './pages/products/products-list/products-list';
import { StockComponent } from './pages/stock/stock';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'products', component: ProductsListComponent },
      { path: 'products/new', component: ProductFormComponent },
      { path: 'stock', component: StockComponent },
    ],
  },
];
