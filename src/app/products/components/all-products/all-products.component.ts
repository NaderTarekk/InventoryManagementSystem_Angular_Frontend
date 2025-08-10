import { AfterViewInit, Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ProductsService } from '../../services/products.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { EditDialogComponent } from '../../../shared/edit-dialog/edit-dialog.component';

export interface UserData {
  id: string;
  name: string;
  progress: string;
  fruit: string;
}

@Component({
  selector: 'app-all-products',
  standalone: false,
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent implements OnInit {
  displayedColumns: string[] = ['image', 'name', 'cost price', 'selling price', 'quantity', 'recorded level', 'is active', 'created at', 'actions'];
  dataSource!: MatTableDataSource<UserData>;
  productsList: string[] = [];
  loader: boolean = false
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  readonly dialog = inject(MatDialog);
  categoriesList: any[] = []

  constructor(private service: ProductsService, private elRef: ElementRef) { }

  ngOnInit(): void {
    this.GetAll();

    this.GetAllCategories();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  GetAll() {
    this.loader = true;
    this.service.GetAllProducts().subscribe((res: any) => {
      // this.productsList = res.map((x: any) => x.name || x.title || x);
      console.log(res);
      this.dataSource = new MatTableDataSource(res);
      this.dataSource.paginator = this.paginator!;
      this.dataSource.sort = this.sort!;
      this.loader = false;
    });
  }

  GetAllCategories() {
    this.service.GetAllCategories().subscribe((res: any) => {
      this.categoriesList = res
    })
  }

  ChangeIsActive(row: any, i: number) {
    const updatedActivity = !row.isActive;
    const updatePayload = {
      id: row.id,
      activity: updatedActivity
    };

    this.service.ChangeIsActive(updatePayload).subscribe(res => {
      row.isActive = updatedActivity;
    })
  }

  openDialog(id: any, enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '300px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { id, deleteType: "deleteProduct" }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.GetAll();
      }
    });
  }

  openEditDialog(data: any, enterAnimationDuration: string, exitAnimationDuration: string): void {
    console.log(data);
    
    const dialogRef = this.dialog.open(EditDialogComponent, {
      width: '500px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: { data , deleteType: "deleteProduct"}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.GetAll();
      }
    });
  }

  getImageSrc(product: any): string {
    if (product.imageData && product.imageContentType) {
      return `data:${product.imageContentType};base64,${product.imageData}`;
    }
    return 'assets/placeholder.png';
  }

  ngAfterViewInit(): void {
    const dropdowns = this.elRef.nativeElement.querySelectorAll('.dropdown') as NodeListOf<HTMLElement>;

    dropdowns.forEach(dropdown => {
      const select = dropdown.querySelector('.select') as HTMLElement;
      const caret = dropdown.querySelector('.caret') as HTMLElement;
      const menu = dropdown.querySelector('.menu') as HTMLElement;
      const options = dropdown.querySelectorAll('.menu li') as NodeListOf<HTMLElement>;
      const selected = dropdown.querySelector('.selected') as HTMLElement;

      select.addEventListener('click', () => {
        select.classList.toggle('select-clicked');
        caret.classList.toggle('caret-rotate');
        menu.classList.toggle('menu-open');
      });

      options.forEach(option => {
        option.addEventListener('click', () => {
          selected.innerText = option.innerText;

          select.classList.remove('select-clicked');
          caret.classList.remove('caret-rotate');
          menu.classList.remove('menu-open');

          options.forEach(opt => opt.classList.remove('active'));
          option.classList.add('active');
        });
      });
    });
  }

  isOpen = false;
  selectedCategory: { name: string } | null = null;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectCategory(category: any) {
    if (category == null) {
      this.GetAll();
    }
    this.selectedCategory = category.name;
    this.service.GetProductsByCategoryId(category.categoryId).subscribe((res: any) => {
      this.dataSource.data = res
    })
  }
}

