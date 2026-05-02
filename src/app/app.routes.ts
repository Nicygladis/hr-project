import { Routes } from '@angular/router';
import { HrLoginComponent } from './hr-login/hr-login';
import { DashboardComponent } from './dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: HrLoginComponent },
  { path: 'login', component: HrLoginComponent },
  { path: 'dashboard', component: DashboardComponent }
];