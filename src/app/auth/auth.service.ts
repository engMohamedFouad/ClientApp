
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7122/Api/Authentication';
  private userSubject = new BehaviorSubject<any | null>(null);
  public user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
    if (token) {
      this.userSubject.next({ token });
    }
  }

  login(credentials: any): Observable<any> {
    const formData = new FormData();
    formData.append('UserName', credentials.username);
    formData.append('Password', credentials.password);

    return this.http.post(`${this.apiUrl}/SignIn`, formData).pipe(
      tap((response: any) => {
        if (response.succeeded && response.data) {
          localStorage.setItem('token', response.data);
          this.userSubject.next({ token: response.data });
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.userSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
