import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component/home.component')
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/features/auth-shell/auth-routing')
  },
  {
    path: 'notes',
    loadChildren: () => import('./notes/features/note-shell/note-routing')
  }
];
