import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'pecas', pathMatch: 'full' },
  { 
    path: 'pecas', 
    loadComponent: () => import('./pecas/pecas-lista/pecas-lista').then(m => m.PecasListaComponent) 
  },
  { 
    path: 'pecas/new', 
    loadComponent: () => import('./pecas/pecas-form/pecas-form').then(m => m.PecasFormComponent) 
  },
  { 
    path: 'pecas/edit/:id', 
    loadComponent: () => import('./pecas/pecas-form/pecas-form').then(m => m.PecasFormComponent) 
  }
];