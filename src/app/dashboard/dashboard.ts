import { Component } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  employees;

  constructor(private empService: EmployeeService) {
    this.employees = this.empService.getEmployees();
  }

  delete(id: number) {
    this.empService.deleteEmployee(id);
    this.employees = this.empService.getEmployees();
  }
}