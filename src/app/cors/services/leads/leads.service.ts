import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs'; 
 
import { API_ENDPOINTS } from '../../../constants/api-endpoints';
import { ApiService } from '../api.service';

@Injectable({
  providedIn: 'root',
})
export class LeadsService {

  constructor(private api: ApiService) {}

  //  CREATE LEAD
  createLead(data: any): Observable<any> {
    return this.api.post(API_ENDPOINTS.LEADS.CREATE, data);
  }

  //  GET ALL LEADS
  getAllLeads(): Observable<any> {
    return this.api.get(API_ENDPOINTS.LEADS.GET_ALL);
  }

  //  GET BY ID
  getLeadById(id: number): Observable<any> {
    return this.api.get(API_ENDPOINTS.LEADS.GET_BY_ID + id);
  }

  //  UPDATE
  updateLead(id: number, data: any): Observable<any> {
    return this.api.put(API_ENDPOINTS.LEADS.UPDATE + id, data);
  }

  //  DELETE
  deleteLead(id: number): Observable<any> {
    return this.api.delete(API_ENDPOINTS.LEADS.DELETE + id);
  }

  //  SEARCH
  searchLeads(query: string): Observable<any> {
    return this.api.get(API_ENDPOINTS.LEADS.SEARCH, {
      q: query
    });
  }

  //  PAGINATION
  getPaginatedLeads(page: number, limit: number, search: string = '') {
    return this.api.get(API_ENDPOINTS.LEADS.GET_ALL, {
      page,
      limit,
      search
    });
  }
}