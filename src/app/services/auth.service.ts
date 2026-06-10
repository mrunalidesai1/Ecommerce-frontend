import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiUrl = 'http://localhost:8082/auth';

  constructor(
    private http: HttpClient
  ) {}

  register(data: any) {

    return this.http.post(
      `${this.apiUrl}/register`,
      data,
      { responseType: 'text' }
    );

  }

  login(data: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/login`,
      data
    );

  }

  saveToken(token: string): void {

    if (typeof window !== 'undefined') {

      localStorage.setItem('token', token);

    }

  }

  getToken(): string | null {

    if (typeof window !== 'undefined') {

      return localStorage.getItem('token');

    }

    return null;

  }

  isLoggedIn(): boolean {

    if (typeof window !== 'undefined') {

      return !!localStorage.getItem('token');

    }

    return false;

  }

  logout(): void {

    if (typeof window !== 'undefined') {

      localStorage.removeItem('token');

    }

  }

}