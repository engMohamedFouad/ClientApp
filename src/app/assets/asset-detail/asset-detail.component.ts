
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AssetService } from '../asset.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { DropdownModule } from 'primeng/dropdown';
import { CategoryService } from '../../categories/category.service';

import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-asset-detail',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, InputTextModule, InputTextareaModule, FormsModule, ToastModule, DropdownModule, ConfirmDialogModule],
  providers: [MessageService, ConfirmationService],
  templateUrl: './asset-detail.component.html',
  styleUrls: ['./asset-detail.component.scss']
})
export class AssetDetailComponent implements OnInit {
  asset: any = null;
  editMode = false;
  loading = true;
  updatedTitle = '';
  updatedDescription = '';
  updatedCategoryId: number | undefined;
  categories: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private assetService: AssetService,
    private categoryService: CategoryService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private router: Router,
    private location: Location
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAsset(+id);
    }
    this.categoryService.getAll().subscribe(res => {
      if (res.succeeded) this.categories = res.data;
    });
  }

  loadAsset(id: number) {
    this.loading = true;
    this.assetService.getById(id).subscribe({
      next: (res) => {
        if (res.data) {
          this.asset = res.data;
          this.updatedTitle = this.asset.title;
          this.updatedDescription = this.asset.description;
          this.updatedCategoryId = this.asset.categoryId;
        }
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  save() {
    this.loading = true;

    const command = {
      id: this.asset.id,
      title: this.updatedTitle,
      description: this.updatedDescription,
      categoryId: this.updatedCategoryId
    };

    this.assetService.updateMetadata(command).subscribe({
      next: () => {
        this.loading = false;
        this.editMode = false;
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Metadata updated' });
        this.loadAsset(this.asset.id);
      },
      error: () => {
        this.loading = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Update failed' });
      }
    });
  }

  deleteAsset() {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this asset?',
      header: 'Confirm Delete',
      icon: 'pi pi-trash',
      accept: () => {
        this.loading = true;
        this.assetService.delete(this.asset.id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Deleted', detail: 'Asset deleted successfully' });
            this.router.navigate(['/assets']);
          },
          error: () => {
            this.loading = false;
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Could not delete asset' });
          }
        });
      }
    });
  }
}
