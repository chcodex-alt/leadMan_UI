import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_ENDPOINTS } from '../../../constants/api-endpoints';
import { ApiService } from '../api.service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {

  constructor(private apiServices: ApiService) {

  }

  getAllMatrix() {
    return this.apiServices.get(API_ENDPOINTS.DASHBOARD.METRICS);
  }
}
