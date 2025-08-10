import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProductsService } from '../../products/services/products.service';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit-dialog',
  standalone: false,
  templateUrl: './edit-dialog.component.html',
  styleUrl: './edit-dialog.component.css'
})
export class EditDialogComponent implements OnInit {
  productForm!: FormGroup;
  loader: boolean = false;
  selectedImage: File | null = null;
  categoriesList: any[] = []

  constructor(
    public dialogRef: MatDialogRef<EditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, // Contains product data
    private fb: FormBuilder,
    private service: ProductsService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    console.log(this.data.data);
    
    this.productForm = this.fb.group({
      id: [this.data.data.id],
      name: [this.data.data.name, Validators.required],
      description: [this.data.data.description, Validators.required],
      recorderLevel: [this.data.data.recorderLevel, Validators.required],
      categoryId: [this.data.data.categoryId, Validators.required],
      costPrice: [this.data.data.costPrice, [Validators.required, Validators.min(0)]],
      sellingPrice: [this.data.data.sellingPrice, [Validators.required, Validators.min(0)]],
      quantity: [this.data.data.quantity, [Validators.required, Validators.min(0)]],
      imageUrl:[this.data.data.imageUrl]
    });

    this.GetAllCategories();
  }

  GetAllCategories() {
    this.service.GetAllCategories().subscribe((res: any) => {
      this.categoriesList = res;
    })
  }

  UpdateProduct() {
    this.loader = true;

    const formData = new FormData();
    if (this.selectedImage) {
      formData.append('image', this.selectedImage, this.selectedImage.name);
    }
    Object.entries(this.productForm.value).forEach(([key, value]) => {
      formData.append(key, value?.toString() ?? '');
    });

    this.service.UpdateProduct(formData).subscribe({
      next: () => {
        this.loader = false;
        this.toastr.success('Product updated successfully');
        this.dialogRef.close(true); // parent can refresh
      },
      error: () => {
        this.loader = false;
        this.toastr.error('Failed to update product');
        this.dialogRef.close(false);
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedImage = event.target.files[0];
  }
}
