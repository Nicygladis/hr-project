import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  employees: any[] = [];

  name = '';
  username = '';
  password = '';

  constructor(
    private empService: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
    if (!localStorage.getItem('login')) {
      alert('Please login first');
      this.router.navigate(['/login']);
    }
    this.loadEmployees();
  }

  loadEmployees() {
    this.employees = this.empService.getEmployees();
  }

  add() {
    const emp = {
      id: Date.now(),
      name: this.name,
      username: this.username,
      password: this.password
    };

    this.empService.addEmployee(emp);
    this.loadEmployees();

    this.name = '';
    this.username = '';
    this.password = '';
  }

  delete(id: number) {
    this.empService.deleteEmployee(id);
    this.loadEmployees();
  }

  logout() {
    localStorage.removeItem('login');
    this.router.navigate(['/login']);
  }
}