import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment'

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  private baseUrl = environment.baseURL;

  constructor(private http: HttpClient) { }

  get<T>(url: string, params?: any) {
    return this.http.get<T>(`${this.baseUrl}/${url}`, { params });
  }

  post<T>(url: string, data: any) {
    return this.http.post<T>(`${this.baseUrl}/${url}`, data);
  }

  put<T>(url: string, data: any) {
    return this.http.put<T>(`${this.baseUrl}/${url}`, data);
  }

  patch<T>(url: string, data: any) {
    return this.http.patch<T>(`${this.baseUrl}/${url}`, data);
  }

  delete<T>(url: string) {
    return this.http.delete<T>(`${this.baseUrl}/${url}`);
  }
}
