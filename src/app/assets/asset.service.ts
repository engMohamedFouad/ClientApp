
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Asset {
  id: number;
  title: string;
  description?: string;
  filePath: string;
  contentType: string;
  sizeBytes: number;
  uploadedOn: string;
  categoryId?: number;
  categoryName?: string;
  tags?: string[];
}

export interface AssetSearchQuery {
  query?: string;
  categoryId?: number;
  pageNumber: number;
  pageSize: number;
}

export interface AssetUpdateCommand {
  id: number;
  title: string;
  description?: string;
  categoryId?: number;
  tags?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AssetService {
  private apiUrl = 'https://localhost:7122/Api/Assets';

  constructor(private http: HttpClient) { }

  search(query: AssetSearchQuery): Observable<any> {
    let params = new HttpParams()
      .set('PageNumber', query.pageNumber)
      .set('PageSize', query.pageSize);

    if (query.query) params = params.set('Query', query.query);
    if (query.categoryId) params = params.set('CategoryId', query.categoryId);

    return this.http.get(`${this.apiUrl}/Search`, { params });
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  upload(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/Upload`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }

  updateMetadata(command: AssetUpdateCommand): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateMetadata`, command);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
