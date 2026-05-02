import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hr-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './hr-login.html',
  styleUrl: './hr-login.css'
})
export class HrLoginComponent {   

  username = '';
  password = '';

  login() {
    if (this.username === 'hr' && this.password === '123') {
      alert("HR Login Successful");
    } else {
      alert("Invalid Login");
    }
  }
}