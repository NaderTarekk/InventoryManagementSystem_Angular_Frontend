import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ProductsService } from '../../../products/services/products.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-category',
  standalone: false,
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.css'
})
export class EditCategoryComponent implements OnInit {
  productForm!: FormGroup;
  loader: boolean = false;
  selectedImage: File | null = null;

  constructor(
    public dialogRef: MatDialogRef<EditCategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, // Contains product data
    private fb: FormBuilder,
    private service: ProductsService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      categoryId: [this.data.data.categoryId],
      name: [this.data.data.name, Validators.required],
    });
  }

  UpdateCategory() {
    this.loader = true;
    
    const formData = new FormData();
    if (this.selectedImage) {
      formData.append('image', this.selectedImage, this.selectedImage.name);
    }
    Object.entries(this.productForm.value).forEach(([key, value]) => {
      formData.append(key, value?.toString() ?? '');
    });

    this.service.UpdateCategory(formData).subscribe({
      next: () => {
        this.loader = false;
        this.toastr.success('Category updated successfully');
        this.dialogRef.close(true); // parent can refresh
      },
      error: () => {
        this.loader = false;
        this.toastr.error('Failed to update category');
        this.dialogRef.close(false);
      }
    });
  }
}