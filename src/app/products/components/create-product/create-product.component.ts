import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-product',
  standalone: false,
  templateUrl: './create-product.component.html',
  styleUrl: './create-product.component.css'
})
export class CreateProductComponent {
  productForm!: FormGroup;
  selectedImage: File | null = null;
  loader: boolean = false
  categoriesList: any[] = []

  constructor(
    private fb: FormBuilder,
    private productService: ProductsService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      categoryId: [''],
      quantity: [0, [Validators.required, Validators.min(0)]],
      recorderLevel: [0, Validators.required],
      costPrice: [0, [Validators.required, Validators.min(0)]],
      sellingPrice: [0, [Validators.required, Validators.min(0)]],
      isActive: [true]
    });

    this.GetAllCategories()
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.loader = true;
      const formData = new FormData();

      Object.entries(this.productForm.value).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      });

      if (this.selectedImage) {
        formData.append('image', this.selectedImage, this.selectedImage.name);
      }

      for (let pair of formData.entries()) {
        console.log(`${pair[0]}: ${pair[1]}`);
      }

      this.productService.CreateProduct(formData).subscribe({
        next: (res) => {
          this.toastr.success(this.productForm.get("name")?.value + ' Added successfully');
          this.loader = false;
          this.productForm.reset();
        },
        error: (err) => {
          this.toastr.error('Error inserting product!');
          this.loader = false;
        }
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }

  GetAllCategories() {
    this.productService.GetAllCategories().subscribe((res: any) => {
      this.categoriesList = res;
    })
  }

  onFileSelected(event: any) {
    this.selectedImage = event.target.files[0];
  }

}
