import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

   private http = inject(HttpClient);
    private router = inject(Router);


  login(email: string, password: string) {
    return this.http.post<any>('https://api.escuelajs.co/api/v1/auth/login', {
      email, password
    });
  }

  setToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
  removeToken() {
    localStorage.removeItem('authToken');
  }
  isLoggedIn(): boolean {
    return !!this.getToken();
  } 
  logout() {
    this.removeToken();
    this.router.navigate(['/login']);
  }

  
}
