import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService, Category } from '../category.service';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, InputTextModule, DialogModule, FormsModule, ConfirmDialogModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.scss']
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  categoryDialog: boolean = false;
  category: Category = { id: 0, name: '' };
  submitted: boolean = false;
  deleteCategoryDialog: boolean = false;

  constructor(
    private categoryService: CategoryService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) { }

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe(res => {
      if (res.succeeded) {
        this.categories = res.data;
      }
    });
  }

  openNew() {
    this.category = { id: 0, name: '' };
    this.submitted = false;
    this.categoryDialog = true;
  }

  editCategory(category: Category) {
    this.category = { ...category };
    this.categoryDialog = true;
  }

  deleteCategory(category: Category) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete ' + category.name + '?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.categoryService.delete(category.id).subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Category Deleted', life: 3000 });
          this.loadCategories();
        });
      }
    });
  }

  hideDialog() {
    this.categoryDialog = false;
    this.submitted = false;
  }

  saveCategory() {
    this.submitted = true;

    if (this.category.name.trim()) {
      if (this.category.id) {

        this.categoryService.update(this.category).subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Category Updated', life: 3000 });
          this.loadCategories();
          this.hideDialog();
        });
      } else {

        const command = { Name: this.category.name, Description: this.category.description };
        this.categoryService.create(command).subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Category Created', life: 3000 });
          this.loadCategories();
          this.hideDialog();
        });
      }
    }
  }
}
