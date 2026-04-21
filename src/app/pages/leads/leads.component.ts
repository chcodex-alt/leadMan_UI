import { Component, OnInit } from '@angular/core'; 
import Swal from 'sweetalert2';
import { Router, RouterLink } from '@angular/router';
import { LeadsService } from '../../cors/services/leads/leads.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leads',
  imports: [CommonModule ,RouterLink],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.css',
})
export class LeadsComponent {

  leads: any[] = [];

  constructor(
    private leadService: LeadsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getAllLeads();
  }

  // ✅ FETCH ALL LEADS
  getAllLeads() {
    this.leadService.getAllLeads().subscribe(
      (res: any) => {  
        this.leads = res; 
      },
      (err) => {
        Swal.fire('Error', err.error.message, 'error');
      }
    );
  }

  // ✅ EDIT
  editLead(lead: any) {
    this.router.navigateByUrl(`/admin/leads/edit/${lead.Id}`);
  }

  // ✅ DELETE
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
            this.getAllLeads(); // refresh
          },
          (err) => {
            Swal.fire('Error', err.error.message, 'error');
          }
        );

      }
    });
  }
}
