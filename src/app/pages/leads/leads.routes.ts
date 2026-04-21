import { Routes } from '@angular/router';
import { LeadsComponent } from './leads.component';
import { LeadCreateComponent } from './lead-create/lead-create.component';

export const LEADS_ROUTES: Routes = [
    {
        path: "", component: LeadsComponent
    },
    {
        path: "create", component: LeadCreateComponent
    }


];
