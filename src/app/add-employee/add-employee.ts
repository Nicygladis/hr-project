import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee-service';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployeeComponent {   // ✅ IMPORTANT

  name = '';
  username = '';
  password = '';

  constructor(private empService: EmployeeService) {}

  add() {
    const newEmp = {
      id: Math.random(),
      name: this.name,
      username: this.username,
      password: this.password
    };

    this.empService.addEmployee(newEmp);
    alert("Employee Added");
  }
}