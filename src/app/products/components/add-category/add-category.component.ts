import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { EditDialogComponent } from '../../../shared/edit-dialog/edit-dialog.component';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { EditCategoryComponent } from '../../../shared/components/edit-category/edit-category.component';

export interface Category {
  name: string;
}

@Component({
  selector: 'app-add-category',
  standalone: false,
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {
  productForm!: FormGroup;
  selectedImage: File | null = null;
  loader: boolean = false
  readonly dialog = inject(MatDialog);
  displayedColumns: string[] = ['Category name', 'Actions'];
  dataSource!: MatTableDataSource<any>;
  categoriesList: any[] = []
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private fb: FormBuilder,
    private productService: ProductsService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
    });

    this.GetAllCategories();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  GetAllCategories() {
    this.productService.GetAllCategories().subscribe((res: any) => {
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator!;
      this.dataSource.sort = this.sort!;
    })
  }

  onSubmit(): void {
    this.loader = true;

    this.productService.CreateNewCategory(this.productForm.get("name")?.value).subscribe({
      next: (res) => {
        this.toastr.success(this.productForm.get("name")?.value + ' Added successfully');
        this.loader = false;
        this.productForm.reset();
        this.GetAllCategories()
      },
      error: (err) => {
        this.toastr.error('Error inserting category!');
        this.loader = false;
      }
    })
  }

  openDialog(id: any, enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '300px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { id, deleteType: "deleteCategory" }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.GetAllCategories();
      }
    });
  }

  openEditDialog(data: any, enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(EditCategoryComponent, {
      width: '500px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { data }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.GetAllCategories();
      }
    });
  }
}
