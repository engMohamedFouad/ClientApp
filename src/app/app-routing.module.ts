import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'auth/login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [AuthGuard] },
  { path: 'assets', loadComponent: () => import('./assets/asset-list/asset-list.component').then(m => m.AssetListComponent), canActivate: [AuthGuard] },
  { path: 'assets/upload', loadComponent: () => import('./assets/asset-upload/asset-upload.component').then(m => m.AssetUploadComponent), canActivate: [AuthGuard] },
  { path: 'assets/:id', loadComponent: () => import('./assets/asset-detail/asset-detail.component').then(m => m.AssetDetailComponent), canActivate: [AuthGuard] },
  { path: 'categories', loadComponent: () => import('./categories/category-list/category-list.component').then(m => m.CategoryListComponent), canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
