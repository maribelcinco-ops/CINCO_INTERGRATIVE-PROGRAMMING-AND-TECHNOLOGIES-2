import { Routes } from '@angular/router';
import { Admin } from './pages/users/admin/admin';
import { Student } from './pages/users/student/student';
import { AddUsers } from './pages/users/add-users/add-users';

export const routes: Routes = [
  {
    path: '',
    component: Admin,
    pathMatch: 'full'
  },
  {
    path: 'students',
    component: Student
  },
  {
    path: 'add-user',
    component: AddUsers
  }
];