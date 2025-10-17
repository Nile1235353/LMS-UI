import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  // styleUrl: './login.component.scss'
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.loading = true;
    console.log('Submitting login', this.email, this.password);
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        console.log('Login response:', res);
        if (res) {
          console.log('Login success, navigating...');
          this.router.navigate(['/layout']);
        } else {
          this.error = 'Invalid email or password';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Login error:', err);
        this.error = 'Login failed. Please try again.';
        this.loading = false;
      }
    });
  }

}
