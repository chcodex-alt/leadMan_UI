import { Routes } from '@angular/router';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { EcommerceComponent } from './pages/dashboard/ecommerce/ecommerce.component';
import { SignInComponent } from './pages/auth-pages/sign-in/sign-in.component';
import { NotFoundComponent } from './pages/other-page/not-found/not-found.component';
import { authGuard } from './cors/services/guards/auth.guard';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [

  {
    path: 'admin',
    component: AppLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: AdminComponent
      },
      {
        path: 'leads',
        loadChildren: () =>
          import('./pages/leads/leads.routes')
            .then(r => r.LEADS_ROUTES)
      },
       
    ]
  },

  {
    path: '',
    redirectTo: 'signin',
    pathMatch: 'full'
  },
  {
    path: 'signin',
    component: SignInComponent
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];
