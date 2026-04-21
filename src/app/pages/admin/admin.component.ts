import { Component } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { BadgeComponent } from '../../shared/components/ui/badge/badge.component';
import { SafeHtmlPipe } from '../../shared/pipe/safe-html.pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, BadgeComponent, SafeHtmlPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  constructor(private dashboardService: DashboardService) { }
  }
