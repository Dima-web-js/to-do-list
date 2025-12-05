import { Routes } from '@angular/router';
import { PageTaskList } from './pages/page-task-list/page-task-list';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: PageTaskList },
  { path: '**', redirectTo: 'tasks' }
];
