import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Router, RouterLink } from '@angular/router';
import { LeadsService } from '../../cors/services/leads/leads.service';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from "../../shared/components/ui/button/button.component";
import { FormsModule } from '@angular/forms';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-leads',
  imports: [CommonModule, RouterLink, ButtonComponent, FormsModule, AgGridModule],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.css',
})
export class LeadsComponent {

  leads: any[] = [];
  totalRecords = 0;

  currentPage = 1;
  itemsPerPage = 1;
  searchTerm = '';


  defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    flex: 1
  };

  columnDefs: ColDef[] = [
    { field: 'name', headerName: 'Name' },
    { field: 'phone', headerName: 'Phone' },
    { field: 'email', headerName: 'Email' },
    { field: 'source', headerName: 'Source' },

    {
      field: 'status',
      headerName: 'Status',
      cellRenderer: (params: any) => {
        const status = params.value;

        let color = '';
        if (status === 'Active') color = 'green';
        if (status === 'Inactive') color = 'red';
        if (status === 'Follow-up') color = 'orange';

        return `<span class="badge ${color}">${status}</span>`;
      }
    },

    {
      field: 'follow_date',
      headerName: 'Follow Date',
      valueFormatter: (params: any) => {
        return params.value
          ? new Date(params.value).toLocaleDateString()
          : '-';
      }
    },

    {
      headerName: 'Actions',
      pinned: 'right',
      width: 120,
      cellRenderer: () => {
        return `
          <div class="flex gap-2">
            <button class="btn-edit">✏️</button>
            <button class="btn-delete">🗑️</button>
          </div>
        `;
      }
    }
  ];

  rowData: any[] = [];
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
        // this.leads = res.data;
        // this.totalRecords = res.total;
        this.rowData = res.data;
        this.totalRecords = res.total;
      });
  }

  onGridReady(params: any) {
    params.api.addEventListener('cellClicked', (event: any) => {

      if (event.colDef.headerName === 'Actions') {

        const action = event.event.target.innerText;

        if (action === 'Edit') {
          this.editLead(event.data);
        }

        if (action === 'Delete') {
          this.deleteLead(event.data);
        }

      }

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
