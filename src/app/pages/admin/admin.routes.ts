import { Routes } from '@angular/router';
import { AdminComponent } from './admin.component'; 
import { LeadsComponent } from '../leads/leads.component';

export const ADMIN_ROUTES: Routes = [
    { 
        path:"", component:LeadsComponent
    }
];
