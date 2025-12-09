
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetService } from '../assets/asset.service';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalAssets = 0;
  recentAssets: any[] = [];

  constructor(private assetService: AssetService) { }

  ngOnInit(): void {

    this.assetService.search({ pageNumber: 1, pageSize: 5 }).subscribe(res => {
      if (res && res.data) {
        if (Array.isArray(res.data)) {
          this.totalAssets = res.data.length;
          this.recentAssets = res.data.slice(0, 5);
        } else {
          this.totalAssets = res.data.totalCount || res.data.totalRecords || 0;
          this.recentAssets = res.data.items || [];
        }
      }
    });
  }
}
