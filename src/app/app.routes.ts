
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home/home')
        .then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.LoginComponent)
  },
  {
    path: 'students/register',
    loadComponent: () =>
      import('./features/students/student-register/student-register')
        .then(m => m.StudentRegisterComponent)
  },
  // {
  //   path: 'dashboard',
  //   canActivate: [authGuard],
  //   loadComponent: () =>
  //     import('./features/dashboard/dashboard/dashboard')
  //       .then(m => m.Dashboard)
  // },
  {
  path: 'librarian-dashboard',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/librarian/librarian-dashboard/librarian-dashboard')
      .then(m => m.LibrarianDashboardComponent)
},
  {
    path: '**',
    redirectTo: ''
  }
];
