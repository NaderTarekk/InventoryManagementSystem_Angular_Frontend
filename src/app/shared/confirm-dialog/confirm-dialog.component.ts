import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProductsService } from '../../products/services/products.service';
import { Toast, ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-confirm-dialog',
  standalone: false,
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css'
})
export class ConfirmDialogComponent {
  loader: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number; deleteType: string },
    private service: ProductsService,
    private taostr: ToastrService
  ) { }


  DeleteProduct() {
    this.loader = true;
    this.service.DeleteProduct(this.data.id.toString()).subscribe(res => {
      this.taostr.success('Deleted successfully')
      this.dialogRef.close(true); // notify parent to refresh data
      this.loader = false;
    }, err => {
      this.taostr.error("Error deleting product!")
      this.loader = false;
      this.dialogRef.close(false);
    })
  }

  DeleteCategory() {
    this.loader = true;
    this.service.DeleteCategory(this.data.id).subscribe(res => {
      this.taostr.success('Deleted successfully')
      this.dialogRef.close(true); // notify parent to refresh data
      this.loader = false;
    }, err => {
      this.taostr.error("Error deleting product!")
      this.loader = false;
      this.dialogRef.close(false);
    })
  }
}
