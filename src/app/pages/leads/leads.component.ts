import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Router, RouterLink } from '@angular/router';
import { LeadsService } from '../../cors/services/leads/leads.service';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from "../../shared/components/ui/button/button.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leads',
  imports: [CommonModule, RouterLink, ButtonComponent , FormsModule],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.css',
})
export class LeadsComponent {

  leads: any[] = [];
  totalRecords = 0;

  currentPage = 1;
  itemsPerPage = 1;
  searchTerm = '';

  constructor(
    private leadService: LeadsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadLeads();
  }

  loadLeads() {
    this.leadService
      .getPaginatedLeads(this.currentPage, this.itemsPerPage, this.searchTerm)
      .subscribe((res: any) => {
        this.leads = res.data;
        this.totalRecords = res.total;
      });
  }

  editLead(lead: any) {
    this.router.navigateByUrl(`/admin/leads/edit/${lead.Id}`);
  }

  deleteLead(lead: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${lead.name}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {

        this.leadService.deleteLead(lead.Id).subscribe(
          () => {
            Swal.fire('Deleted!', 'Lead deleted successfully', 'success');
            this.loadLeads(); // refresh
          },
          (err) => {
            Swal.fire('Error', err.error.message, 'error');
          }
        );

      }
    });
  }



  get totalPages(): number {
    return Math.ceil(this.totalRecords / this.itemsPerPage);
  }

  get currentItems(): any {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.leads.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadLeads();
    }
  }

  onSearch() {
    this.currentPage = 1;
    this.loadLeads();
  }

}
