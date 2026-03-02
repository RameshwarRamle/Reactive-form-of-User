import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './shared/components/user-dashboard/user-dashboard.component';
import { SingleUserComponent } from './shared/components/single-user/single-user.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { ProductDashboardComponent } from './Products/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './Products/product-form/product-form.component';
import { ProductCardComponent } from './Products/product-card/product-card.component';

const routes: Routes = [
  {
    path: '',
    component: UserDashboardComponent,
  },
  {
    path: 'users',
    component: UserDashboardComponent,
  },
  {
    path: 'users/addform',
    component: UserFormComponent,
  },

  {
    path: 'users/:id/edit',
    component: UserFormComponent,
  },
  {
    path: 'users/:id',
    component: SingleUserComponent,
  },
  {
    path: 'products',
    component: ProductDashboardComponent,
    children: [
      {
        path: 'addform',
        component: ProductFormComponent,
      },
      {
        path: ':id/edit',
        component: ProductFormComponent,
      },
      {
        path: ':id',
        component: ProductCardComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
