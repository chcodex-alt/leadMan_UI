import { Component } from '@angular/core';
import Swal from 'sweetalert2';

import { ComponentCardComponent } from '../../../shared/components/common/component-card/component-card.component';
import { LabelComponent } from '../../../shared/components/form/label/label.component';
import { InputFieldComponent } from '../../../shared/components/form/input/input-field.component';
import { PhoneInputComponent } from '../../../shared/components/form/group-input/phone-input/phone-input.component';
import { CommonModule } from '@angular/common';
import { LeadsService } from '../../../cors/services/leads/leads.service';
import { DatePickerComponent } from "../../../shared/components/form/date-picker/date-picker.component";

@Component({
  selector: 'app-lead-create',
  standalone: true,
  imports: [
    CommonModule,
    ComponentCardComponent,
    LabelComponent,
    InputFieldComponent,
    PhoneInputComponent,
    DatePickerComponent
],
  templateUrl: './lead-create.component.html',
  styleUrl: './lead-create.component.css',
})
export class LeadCreateComponent {

  name: any = '';
  email: any = '';
  phone: any = '';
  source: any = '';
  status: any = 'Inactive';
  follow_date: any = '';

  constructor(private leadsService: LeadsService) {}

   
  saveLead() {

    const payload = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      source: this.source,
      status: this.status,
      follow_date: this.follow_date.selectedDates[0],
    };


    console.log(payload)
  
    this.leadsService.createLead(payload).subscribe(
      (res: any) => {
        Swal.fire({
          text: 'Lead created successfully',
          icon: 'success',
        });

        this.resetForm();
      },
      (err) => {
        console.log(err)
        Swal.fire({
          text: err?.error?.message || 'Something went wrong',
          icon: 'error',
        });
      }
    );
  }

  

  // 🔄 RESET FORM
  resetForm() {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.source = '';
    this.status = 'Inactive';
    this.follow_date = '';
  }

  // ❌ CANCEL
  cancel() {
    this.resetForm();
  }
}