
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetService, Asset } from '../asset.service';
import { CategoryService } from '../../categories/category.service';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { Router, RouterModule } from '@angular/router';

import { DropdownModule } from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-asset-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, InputTextModule, ConfirmDialogModule, ToastModule, RouterModule, DropdownModule, FormsModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './asset-list.component.html',
  styleUrls: ['./asset-list.component.scss']
})
export class AssetListComponent implements OnInit {
  assets: Asset[] = [];
  categories: any[] = [];
  selectedCategoryId: number | undefined;
  totalRecords = 0;
  loading = true;
  pageSize = 10;

  constructor(
    private assetService: AssetService,
    private categoryService: CategoryService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) { }

  ngOnInit() {
    this.categoryService.getAll().subscribe(res => {
      if (res.succeeded) {
        this.categories = res.data;
      }
    });
  }

  loadAssets(event: any) {
    this.loading = true;
    const pageNumber = (event.first / event.rows) + 1;
    const pageSize = event.rows;


    this.assetService.search({ pageNumber, pageSize, categoryId: this.selectedCategoryId }).subscribe({
      next: (res) => {
        if (Array.isArray(res.data)) {
          this.assets = res.data;
          this.totalRecords = res.data.length;
        } else {
          this.assets = res.data.items;
          this.totalRecords = res.data.totalCount;
        }
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  onCategoryChange() {
    this.loadAssets({ first: 0, rows: this.pageSize });
  }

  deleteAsset(asset: Asset) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete ' + asset.title + '?',
      accept: () => {
        this.assetService.delete(asset.id).subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Confirmed', detail: 'Asset deleted' });
          this.loadAssets({ first: 0, rows: this.pageSize });
        });
      }
    });
  }

  viewAsset(id: number) {
    this.router.navigate(['/assets', id]);
  }
}
