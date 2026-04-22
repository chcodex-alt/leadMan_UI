import { Component } from '@angular/core';
import { BadgeComponent } from '../../shared/components/ui/badge/badge.component';
import { SafeHtmlPipe } from '../../shared/pipe/safe-html.pipe';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../cors/services/dashboard/dashboard.service';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, BadgeComponent, SafeHtmlPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  dashboardData: any = {
    totalLeads: 0,
    activeLeads: 0,
    inactiveLeads: 0,
    followUpLeads: 0
  };
  loading = false;

  constructor(private dashboardService: DashboardService) { }


  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loading = true;
    this.dashboardService.getAllMatrix().subscribe(
      (res: any) => {
        this.dashboardData = res;
        this.loading = false;
      },
      (err) => {
        console.error(err);
        this.loading = false;
      }
    );
  }
}
