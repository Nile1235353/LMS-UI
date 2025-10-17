import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [
    RouterModule,CommonModule
  ],
  standalone: true,
  templateUrl: './profile.component.html',
  // styleUrl: './profile.component.scss'
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  user: { userId: string; fullName: string; role: string ; email: string;
    position: string;
    department: string;
    phoneNumber: string;
    nrc: string;
    employeeId: string;} | null = null;

  constructor(private auth: AuthService) {
    this.user = this.auth.getUser(); // login user info fetch

}}
