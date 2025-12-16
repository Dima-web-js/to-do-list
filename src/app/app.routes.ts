import { Routes } from '@angular/router';


export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },

  {
    path: 'tasks',
    loadComponent: () =>
      import('./pages/page-task-list/page-task-list').then((m) => m.PageTaskList),
  },

  { path: '**', redirectTo: 'tasks' }
];
