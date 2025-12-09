
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetService } from '../asset.service';
import { CategoryService } from '../../categories/category.service';
import { FileUploadModule, FileSelectEvent } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { DropdownModule } from 'primeng/dropdown';

@Component({
  selector: 'app-asset-upload',
  standalone: true,
  imports: [CommonModule, FileUploadModule, ButtonModule, InputTextModule, InputTextareaModule, ToastModule, FormsModule, DropdownModule],
  providers: [MessageService],
  templateUrl: './asset-upload.component.html',
  styleUrls: ['./asset-upload.component.scss']
})
export class AssetUploadComponent implements OnInit {
  title: string = '';
  description: string = '';
  selectedFile: File | null = null;
  loading = false;
  categories: any[] = [];
  selectedCategoryId: number | undefined;

  constructor(
    private assetService: AssetService,
    private categoryService: CategoryService,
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

  onFileSelect(event: any) {

    if (event.files && event.files.length > 0) {
      this.selectedFile = event.files[0];

      if (!this.title) {
        this.title = this.selectedFile?.name || '';
      }
    }
  }

  upload() {
    if (!this.selectedFile || !this.title) {
      this.messageService.add({ severity: 'warn', summary: 'Validation', detail: 'File and Title are required' });
      return;
    }

    const formData = new FormData();
    formData.append('File', this.selectedFile);
    formData.append('Title', this.title);
    if (this.description) formData.append('Description', this.description);
    if (this.selectedCategoryId) formData.append('CategoryId', this.selectedCategoryId.toString());

    this.loading = true;
    this.assetService.upload(formData).subscribe({
      next: (event) => {

        if (event && event.body) {
          this.loading = false;
          this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Asset uploaded' });
          setTimeout(() => this.router.navigate(['/assets']), 1000);
        }
      },
      error: () => {
        this.loading = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Upload failed' });
      }
    });
  }
}
