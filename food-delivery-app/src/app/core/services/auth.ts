import { Injectable, inject, signal, computed, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

export interface AuthResponse {
  token: string;
  user: { id: string; email: string };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private readonly TOKEN_KEY = 'auth_token';
  private get storage(): Storage | null {
    return isPlatformBrowser(this.platformId) ? localStorage : null;
  }

  // Hold the token state reactively using a Signal
  private tokenSignal = signal<string | null>(
    this.storage?.getItem(this.TOKEN_KEY) ?? null
  );

  // Expose a read-only computed signal for guards and templates
  isAuthenticated = computed(() => !!this.tokenSignal());

  login(credentials: { username: string; password: string }) {
    return this.http.post<AuthResponse>('/api/auth/login', credentials).pipe(
      tap((response) => {
        this.storage?.getItem(this.TOKEN_KEY) ?? null;
        this.tokenSignal.set(response.token);
      })
    );
  }

  logout() {
    this.storage?.getItem(this.TOKEN_KEY) ?? null;
    this.tokenSignal.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }
}