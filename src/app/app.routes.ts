import { Routes } from '@angular/router';
import { LayoutComponent } from './components/template/layout/layout';
import { ProductsListComponent } from './pages/products/products-list/products-list';
import { ProductFormComponent } from './pages/products/product-form/product-form';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'products', component: ProductsListComponent },
      { path: 'products/new', component: ProductFormComponent },
    ],
  },
];
