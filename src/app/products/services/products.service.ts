import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }

  CreateProduct(data: any) {
    return this.http.post(environment.productsApi + "Create", data);
  }

  GetAllProducts() {
    return this.http.get(environment.productsApi + "GetAll")
  }

  DeleteProduct(id: string) {
    return this.http.delete(environment.productsApi + "Delete/" + id)
  }

  UpdateProduct(fd: FormData) {
    return this.http.put(environment.productsApi + "Update", fd)
  }

  ChangeIsActive(data: any) {
    return this.http.put(environment.productsApi + "ChangeIsActive", data)
  }

  GetAllCategories() {
    return this.http.get(environment.categoriesApi + "GetAll")
  }

  GetProductsByCategoryId(id: number) {
    return this.http.get(
      `${environment.categoriesApi}GetProductsByCategoryId?id=${id}`
    );
  }

  CreateNewCategory(name: string) {
    return this.http.post(
      environment.categoriesApi + "Create", JSON.stringify(name),                   
    { headers: { 'Content-Type': 'application/json' } } 
    );
  }

  DeleteCategory(id: any) {
    return this.http.delete(environment.categoriesApi + "Delete/" + id)
  }

  UpdateCategory(fd: FormData) {
    return this.http.put(environment.categoriesApi + "Update", fd)
  }
}
