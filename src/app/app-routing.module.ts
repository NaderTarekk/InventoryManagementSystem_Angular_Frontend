import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateProductComponent } from './products/components/create-product/create-product.component';
import { AllProductsComponent } from './products/components/all-products/all-products.component';
import { LoginComponent } from './users/components/login/login.component';
import { AllUsersComponent } from './users/components/all-users/all-users.component';
import { SignupComponent } from './users/components/signup/signup.component';
import { AddCategoryComponent } from './products/components/add-category/add-category.component';

const routes: Routes = [
  { path: "products/create-product", component: CreateProductComponent },
  { path: "categories/add-category", component: AddCategoryComponent },
  { path: "users/login", component: LoginComponent },
  { path: "users/signup", component: SignupComponent },
  { path: "users/all-users", component: AllUsersComponent },
  { path: '', component: AllProductsComponent }, 
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
