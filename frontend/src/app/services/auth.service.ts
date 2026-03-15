import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Check if token exists on load
    const token = localStorage.getItem('token');
    if (token) {
      this.currentUserSubject.next({ token, role: localStorage.getItem('role') });
    }
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((res: any) => this.setSession(res))
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('accountId');
    this.currentUserSubject.next(null);
  }

  public get token(): string | null {
    return localStorage.getItem('token');
  }

  public get role(): string | null {
    return localStorage.getItem('role');
  }
  
  public get isLoggedIn(): boolean {
    return !!this.token;
  }

  public get accountId(): string | null {
    return localStorage.getItem('accountId');
  }

  private setSession(authResult: any) {
    localStorage.setItem('token', authResult.token);
    localStorage.setItem('role', authResult.role);
    localStorage.setItem('accountId', authResult.accountId);
    this.currentUserSubject.next({ token: authResult.token, role: authResult.role, accountId: authResult.accountId });
  }
}
