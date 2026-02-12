import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-left">
        <div class="brand">
          <span class="brand-icon">🏦</span>
          <h1>Arthayam</h1>
          <p>Bank Management System</p>
        </div>
        <div class="tagline">
          <h2>Secure. Fast. Reliable.</h2>
          <p>Manage your finances with confidence using our cutting-edge banking platform.</p>
        </div>
        <div class="features-mini">
          <div class="feature-dot"><span>🔒</span> End-to-end encryption</div>
          <div class="feature-dot"><span>⚡</span> Real-time transactions</div>
          <div class="feature-dot"><span>📊</span> Smart analytics</div>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-card">
          <h2>Welcome Back</h2>
          <p class="subtitle">Sign in to your account</p>
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Username</label>
              <div class="input-wrapper">
                <span class="input-icon">👤</span>
                <input type="text" formControlName="username" placeholder="Enter your username">
              </div>
            </div>
            <div class="form-group">
              <label>Password</label>
              <div class="input-wrapper">
                <span class="input-icon">🔑</span>
                <input type="password" formControlName="password" placeholder="Enter your password">
              </div>
            </div>
            <button type="submit" class="btn-primary" [disabled]="loginForm.invalid">
              <span *ngIf="!loading">Sign In</span>
              <span *ngIf="loading">Signing in...</span>
            </button>
            <p class="error-msg" *ngIf="errorMessage">{{ errorMessage }}</p>
          </form>
          <div class="auth-footer">
            <p>Don't have an account? <a routerLink="/signup">Create one</a></p>
            <a routerLink="/" class="back-home">← Back to Home</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      display: flex;
      min-height: 100vh;
      background: #0f0c29;
    }
    .auth-left {
      flex: 1;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 3rem;
      color: white;
      position: relative;
      overflow: hidden;
    }
    .auth-left::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -50%;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
      border-radius: 50%;
    }
    .brand {
      margin-bottom: 2rem;
      position: relative;
      z-index: 1;
    }
    .brand-icon { font-size: 3rem; }
    .brand h1 {
      font-size: 2.5rem;
      margin: 0.5rem 0 0.2rem;
      font-weight: 800;
      letter-spacing: 2px;
    }
    .brand p { opacity: 0.8; font-size: 1rem; }
    .tagline { position: relative; z-index: 1; margin-bottom: 2rem; }
    .tagline h2 { font-size: 1.8rem; margin: 0 0 0.5rem; font-weight: 700; }
    .tagline p { opacity: 0.85; line-height: 1.6; }
    .features-mini { position: relative; z-index: 1; }
    .feature-dot {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0;
      font-size: 0.9rem;
      opacity: 0.9;
    }
    .auth-right {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
      padding: 2rem;
    }
    .auth-card {
      width: 100%;
      max-width: 420px;
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 2.5rem;
    }
    .auth-card h2 {
      color: white;
      font-size: 1.8rem;
      font-weight: 700;
      margin: 0 0 0.3rem;
    }
    .subtitle { color: rgba(255,255,255,0.5); margin: 0 0 2rem; font-size: 0.9rem; }
    .form-group { margin-bottom: 1.2rem; }
    label {
      display: block;
      color: rgba(255,255,255,0.7);
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 0.4rem;
    }
    .input-wrapper {
      display: flex;
      align-items: center;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      overflow: hidden;
      transition: border-color 0.3s;
    }
    .input-wrapper:focus-within { border-color: #667eea; }
    .input-icon { padding: 0 0.8rem; font-size: 1rem; }
    input {
      flex: 1;
      padding: 0.8rem 0.8rem 0.8rem 0;
      background: transparent;
      border: none;
      color: white;
      font-size: 0.9rem;
      outline: none;
    }
    input::placeholder { color: rgba(255,255,255,0.3); }
    .btn-primary {
      width: 100%;
      padding: 0.85rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      margin-top: 0.5rem;
      transition: all 0.3s;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(102,126,234,0.4); }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    .error-msg {
      color: #f87171;
      text-align: center;
      margin-top: 0.8rem;
      font-size: 0.85rem;
      padding: 0.5rem;
      background: rgba(248,113,113,0.1);
      border-radius: 8px;
    }
    .auth-footer {
      text-align: center;
      margin-top: 1.5rem;
      color: rgba(255,255,255,0.5);
      font-size: 0.85rem;
    }
    .auth-footer a {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }
    .auth-footer a:hover { color: #a78bfa; }
    .back-home {
      display: inline-block;
      margin-top: 0.5rem;
      font-size: 0.8rem;
    }
    @media (max-width: 768px) {
      .auth-page { flex-direction: column; }
      .auth-left { padding: 2rem; min-height: auto; }
      .tagline h2 { font-size: 1.3rem; }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.authService.login(this.loginForm.value).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: (err) => {
          this.errorMessage = 'Invalid credentials';
          this.loading = false;
        }
      });
    }
  }
}
