import { Injectable } from '@angular/core';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: Employee[] = [
    { id: 1, name: 'John', username: 'john', password: '123' }
  ];

  getEmployees() {
    return this.employees;
  }

  addEmployee(emp: Employee) {   
    this.employees.push(emp);
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter(e => e.id !== id);
  }
}