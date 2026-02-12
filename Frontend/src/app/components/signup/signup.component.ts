import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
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
          <h2>Start Your Journey</h2>
          <p>Join thousands of users who trust Arthayam for their everyday banking needs.</p>
        </div>
        <div class="steps">
          <div class="step"><span class="step-num">1</span> Create your account</div>
          <div class="step"><span class="step-num">2</span> Set up your profile</div>
          <div class="step"><span class="step-num">3</span> Start banking instantly</div>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-card">
          <h2>Create Account</h2>
          <p class="subtitle">Fill in your details to get started</p>
          <form [formGroup]="signupForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Username</label>
              <div class="input-wrapper">
                <span class="input-icon">👤</span>
                <input type="text" formControlName="username" placeholder="Choose a username">
              </div>
            </div>
            <div class="form-group">
              <label>Email</label>
              <div class="input-wrapper">
                <span class="input-icon">✉️</span>
                <input type="email" formControlName="email" placeholder="your@email.com">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Password</label>
                <div class="input-wrapper">
                  <span class="input-icon">🔑</span>
                  <input type="password" formControlName="password" placeholder="Create password">
                </div>
              </div>
              <div class="form-group">
                <label>Mobile</label>
                <div class="input-wrapper">
                  <span class="input-icon">📱</span>
                  <input type="text" formControlName="mobile" placeholder="+91 XXXXXXXXXX">
                </div>
              </div>
            </div>
            <button type="submit" class="btn-primary" [disabled]="signupForm.invalid">
              <span *ngIf="!loading">Create Account</span>
              <span *ngIf="loading">Creating...</span>
            </button>
            <p class="error-msg" *ngIf="errorMessage">{{ errorMessage }}</p>
            <p class="success-msg" *ngIf="successMessage">{{ successMessage }}</p>
          </form>
          <div class="auth-footer">
            <p>Already have an account? <a routerLink="/login">Sign in</a></p>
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
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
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
      bottom: -30%;
      left: -30%;
      width: 80%;
      height: 80%;
      background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
      border-radius: 50%;
    }
    .brand { margin-bottom: 2rem; position: relative; z-index: 1; }
    .brand-icon { font-size: 3rem; }
    .brand h1 { font-size: 2.5rem; margin: 0.5rem 0 0.2rem; font-weight: 800; letter-spacing: 2px; }
    .brand p { opacity: 0.8; }
    .tagline { position: relative; z-index: 1; margin-bottom: 2rem; }
    .tagline h2 { font-size: 1.8rem; margin: 0 0 0.5rem; font-weight: 700; }
    .tagline p { opacity: 0.85; line-height: 1.6; }
    .steps { position: relative; z-index: 1; }
    .step {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.5rem 0;
      font-size: 0.95rem;
    }
    .step-num {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.8rem;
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
      max-width: 460px;
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 2.5rem;
    }
    .auth-card h2 { color: white; font-size: 1.8rem; font-weight: 700; margin: 0 0 0.3rem; }
    .subtitle { color: rgba(255,255,255,0.5); margin: 0 0 1.5rem; font-size: 0.9rem; }
    .form-group { margin-bottom: 1rem; }
    .form-row { display: flex; gap: 1rem; }
    .form-row .form-group { flex: 1; }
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
    .input-wrapper:focus-within { border-color: #38ef7d; }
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
      background: linear-gradient(135deg, #11998e, #38ef7d);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      margin-top: 0.5rem;
      transition: all 0.3s;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(56,239,125,0.3); }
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
    .success-msg {
      color: #4ade80;
      text-align: center;
      margin-top: 0.8rem;
      font-size: 0.85rem;
      padding: 0.5rem;
      background: rgba(74,222,128,0.1);
      border-radius: 8px;
    }
    .auth-footer {
      text-align: center;
      margin-top: 1.5rem;
      color: rgba(255,255,255,0.5);
      font-size: 0.85rem;
    }
    .auth-footer a { color: #38ef7d; text-decoration: none; font-weight: 600; }
    .auth-footer a:hover { color: #4ade80; }
    .back-home { display: inline-block; margin-top: 0.5rem; font-size: 0.8rem; }
    @media (max-width: 768px) {
      .auth-page { flex-direction: column; }
      .auth-left { padding: 2rem; min-height: auto; }
      .form-row { flex-direction: column; gap: 0; }
    }
  `]
})
export class SignupComponent {
  signupForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.authService.signup(this.signupForm.value).subscribe({
        next: () => {
          this.successMessage = 'Account created! Redirecting to login...';
          setTimeout(() => this.router.navigate(['/login']), 1500);
        },
        error: (err) => {
          this.errorMessage = 'Registration failed. Username may already exist.';
          this.loading = false;
        }
      });
    }
  }
}
