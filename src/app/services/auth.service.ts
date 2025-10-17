// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';

export interface LoginResponse {
  token: string;
  user: { userId: string; fullName: string; role: string; };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiBaseUrl = 'https://localhost:44320/api';
  private tokenKey = 'rgl_lms_token';
  private userKey = 'rgl_lms_user';

  // BehaviorSubject to keep current user info across app
  private currentUserSubject = new BehaviorSubject<LoginResponse | null>(this.getStoredAuth());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiBaseUrl}/User/login`, { email, password })
      .pipe(
        map(res => {
          this.setAuth(res);
          return res;
        })
      );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
  }

  private setAuth(res: LoginResponse) {
    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem(this.userKey, JSON.stringify(res.user));
    this.currentUserSubject.next(res);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): { userId: string; fullName: string; role: string;   email: string;
    position: string;
    department: string;
    phoneNumber: string;
    nrc: string;
    employeeId: string;} | null {
    const s = localStorage.getItem(this.userKey);
    return s ? JSON.parse(s) : null;
  }

  private getStoredAuth(): LoginResponse | null {
    const token = localStorage.getItem(this.tokenKey);
    const user = localStorage.getItem(this.userKey);
    if (token && user) {
      return { token, user: JSON.parse(user) };
    }
    return null;
  }

  // isLoggedIn(): boolean {
  //   return !!localStorage.getItem('token'); // ✅ check JWT token exists
  // }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('rgl_lms_token'); // ✅ မှန်
}

}
