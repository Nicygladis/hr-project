import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hr-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './hr-login.html'
})
export class HrLoginComponent {

  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (this.username === 'hr' && this.password === '123') {
      localStorage.setItem('login', 'true');
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid Login');
    }
  }
}