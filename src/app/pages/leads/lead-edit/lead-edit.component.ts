import { Component } from '@angular/core';
import { ComponentCardComponent } from "../../../shared/components/common/component-card/component-card.component";
import { LabelComponent } from "../../../shared/components/form/label/label.component";
import { InputFieldComponent } from "../../../shared/components/form/input/input-field.component";
import { DatePickerComponent } from "../../../shared/components/form/date-picker/date-picker.component";
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { LeadsService } from '../../../cors/services/leads/leads.service';
import { PhoneInputComponent } from '../../../shared/components/form/group-input/phone-input/phone-input.component';

@Component({
  selector: 'app-lead-edit',
  imports: [ComponentCardComponent, LabelComponent, InputFieldComponent, DatePickerComponent, PhoneInputComponent],
  templateUrl: './lead-edit.component.html',
  styleUrl: './lead-edit.component.css',
})
export class LeadEditComponent {

  leadId: any = '';

  name: any = '';
  email: any = '';
  phone: any = '';
  source: any = '';
  status: any = '';
  follow_date: any = '';


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private leadService: LeadsService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.leadId = params.get('id');

      if (this.leadId) {
        this.loadLead(this.leadId);
      }
    });
  }

  loadLead(id: number) {
    this.leadService.getLeadById(id).subscribe({
      next: (res: any) => {
        const lead = res.data || res;

        this.name = lead.name;
        this.email = lead.email;
        this.phone = lead.phone;
        this.source = lead.source;
        this.status = lead.status;
        this.follow_date = lead.follow_date;
      },
      error: (err) => {
        Swal.fire('Error', err.error?.message || 'Failed to load lead', 'error');
      }
    });
  }

  // ✅ UPDATE LEAD
  updateLead() {

    const payload = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      source: this.source,
      status: this.status,
      follow_date: this.follow_date
    };

    this.leadService.updateLead(this.leadId, payload).subscribe({
      next: () => {
        Swal.fire('Success', 'Lead updated successfully', 'success');

        // redirect to list
        this.router.navigateByUrl('/admin/leads');
      },
      error: (err) => {
        Swal.fire('Error', err.error?.message || 'Update failed', 'error');
      }
    });
  }

  // ✅ CANCEL
  cancel() {
    this.router.navigateByUrl('/admin/leads');
  }
}
