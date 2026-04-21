import { Injectable } from '@angular/core';
import { ApiService } from '../../cors/services/api.service'; 

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private apiS: ApiService) { }
 

}
