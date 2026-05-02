import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private key = 'employees';

  getEmployees() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  addEmployee(emp: any) {
    const list = this.getEmployees();
    list.push(emp);
    localStorage.setItem(this.key, JSON.stringify(list));
  }

  deleteEmployee(id: number) {
    const list = this.getEmployees().filter((e: any) => e.id !== id);
    localStorage.setItem(this.key, JSON.stringify(list));
  }
}