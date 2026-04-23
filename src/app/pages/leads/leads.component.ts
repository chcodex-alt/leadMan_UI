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
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, FormsModule, AgGridModule],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.css',
})
export class LeadsComponent implements OnInit {

  totalRecords = 0;
  currentPage = 1;
  itemsPerPage = 10;
  searchTerm = '';

  rowData: any[] = [];

  constructor(
    private leadService: LeadsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadLeads();
  }

  // 🔹 Default column config
  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    flex: 1
  };

  // 🔹 Columns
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
      field: 'actions',
      pinned: 'right',
      width: 120,
      cellRenderer: () => {
        return `
          <div class="flex gap-2">
            <button class="btn-edit" data-action="edit">✏️</button>
            <button class="btn-delete" data-action="delete">🗑️</button>
          </div>
        `;
      }
    }
  ];

  // 🔹 Load data
  loadLeads() {
    this.leadService
      .getPaginatedLeads(this.currentPage, this.itemsPerPage, this.searchTerm)
      .subscribe((res: any) => {
        this.rowData = res.data;
        this.totalRecords = res.total;
      });
  }

  // 🔹 Grid event
  onGridReady(params: any) {
    params.api.addEventListener('cellClicked', (event: any) => {

      if (event.colDef.field === 'actions') {

        const target = event.event.target;

        const action =
          target.getAttribute('data-action') ||
          target.closest('button')?.getAttribute('data-action');

        if (action === 'edit') {
          this.editLead(event.data);
        }

        if (action === 'delete') {
          this.deleteLead(event.data);
        }

      }

    });
  }

  // 🔹 Edit
  editLead(lead: any) {
    this.router.navigate(['/admin/leads/edit', lead.Id]); // ✅ FIXED
  }

  // 🔹 Delete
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
            this.loadLeads();
          },
          (err) => {
            Swal.fire('Error', err.error.message, 'error');
          }
        );

      }
    });
  }

  // 🔹 Pagination
  goToPage(page: number) {
    this.currentPage = page;
    this.loadLeads();
  }

  onSearch() {
    this.currentPage = 1;
    this.loadLeads();
  }
}