import { Component } from '@angular/core';
import { HrLoginComponent } from './hr-login/hr-login';
import { AddEmployeeComponent } from './add-employee/add-employee';
import { DashboardComponent } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HrLoginComponent,        // 
    AddEmployeeComponent,    // 
    DashboardComponent       
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}