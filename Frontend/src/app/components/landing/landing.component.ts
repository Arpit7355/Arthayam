import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-brand">
        <span class="brand-icon">🏦</span>
        <span class="brand-text">अर्थायम्</span>
      </div>
      <div class="nav-links">
        <a routerLink="/" class="nav-link active">Home</a>
        <a (click)="scrollTo('features')" class="nav-link">Features</a>
        <a routerLink="/contact" class="nav-link">Contact Us</a>
        <ng-container *ngIf="isLoggedIn; else guestLinks">
          <a routerLink="/dashboard" class="nav-btn signup-btn">Dashboard</a>
          <a (click)="logout()" class="nav-btn login-btn" style="cursor:pointer">Logout</a>
        </ng-container>
        <ng-template #guestLinks>
          <a routerLink="/login" class="nav-btn login-btn">Login</a>
          <a routerLink="/signup" class="nav-btn signup-btn">Sign Up</a>
        </ng-template>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <span class="hero-badge">✨ Next-Gen Banking Platform</span>
        <h1>Banking Made <span class="gradient-text">Simple</span> & <span class="gradient-text">Secure</span></h1>
        <p>Experience seamless financial management with real-time transactions, smart analytics, and military-grade security — all in one powerful platform.</p>
        <div class="hero-actions">
          <a routerLink="/signup" class="btn-primary">Get Started Free →</a>
          <a (click)="scrollTo('features')" class="btn-secondary">Explore Features</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">10K+</span>
            <span class="stat-label">Active Users</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">₹50Cr+</span>
            <span class="stat-label">Transactions</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">99.9%</span>
            <span class="stat-label">Uptime</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features" id="features">
      <div class="section-header">
        <span class="section-badge">Features</span>
        <h2>Everything You Need to Manage Your Finances</h2>
        <p>Powerful tools built for modern banking</p>
      </div>
      <div class="features-grid">
        <div class="feature-card" *ngFor="let f of features">
          <span class="feature-icon">{{ f.icon }}</span>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="cta-content">
        <h2>Ready to Transform Your Banking?</h2>
        <p>Join thousands of satisfied users and take control of your financial future today.</p>
        <a routerLink="/signup" class="btn-primary large">Create Free Account →</a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span>🏦</span> <strong>अर्थायम्</strong> — Bank Management System
        </div>
        <div class="footer-links">
          <a routerLink="/">Home</a>
          <a routerLink="/contact">Contact</a>
          <a routerLink="/login">Login</a>
        </div>
        <p class="copyright">© 2026 Arthayam. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    :host { display: block; background: #0f0c29; color: white; }

    /* Navbar */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 3rem;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      background: rgba(15,12,41,0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.3rem;
      font-weight: 800;
    }
    .brand-icon { font-size: 1.5rem; }
    .nav-links { display: flex; align-items: center; gap: 0.5rem; }
    .nav-link {
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.2s;
      cursor: pointer;
    }
    .nav-link:hover, .nav-link.active { color: white; }
    .nav-btn {
      text-decoration: none;
      padding: 0.5rem 1.2rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
      transition: all 0.2s;
    }
    .login-btn {
      color: white;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .login-btn:hover { border-color: rgba(255,255,255,0.5); }
    .signup-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }
    .signup-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(102,126,234,0.3); }

    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 6rem 2rem 4rem;
      position: relative;
      overflow: hidden;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse at 20% 50%, rgba(102,126,234,0.15) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 50%, rgba(118,75,162,0.15) 0%, transparent 50%),
        radial-gradient(ellipse at 50% 0%, rgba(56,239,125,0.08) 0%, transparent 40%);
    }
    .hero-content { max-width: 720px; position: relative; z-index: 1; }
    .hero-badge {
      display: inline-block;
      background: rgba(102,126,234,0.15);
      color: #a78bfa;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      border: 1px solid rgba(167,139,250,0.2);
    }
    .hero h1 {
      font-size: 3.2rem;
      line-height: 1.2;
      font-weight: 800;
      margin: 0 0 1.2rem;
    }
    .gradient-text {
      background: linear-gradient(135deg, #667eea, #764ba2, #38ef7d);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero p {
      font-size: 1.1rem;
      color: rgba(255,255,255,0.6);
      line-height: 1.7;
      margin-bottom: 2rem;
    }
    .hero-actions { display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; }
    .btn-primary {
      display: inline-block;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.8rem 1.8rem;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 700;
      font-size: 0.95rem;
      transition: all 0.3s;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(102,126,234,0.4); }
    .btn-primary.large { padding: 1rem 2.5rem; font-size: 1.05rem; }
    .btn-secondary {
      display: inline-block;
      color: rgba(255,255,255,0.8);
      padding: 0.8rem 1.8rem;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
      border: 1px solid rgba(255,255,255,0.2);
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-secondary:hover { border-color: rgba(255,255,255,0.5); color: white; }
    .hero-stats {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      padding: 1.5rem 2rem;
      background: rgba(255,255,255,0.04);
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.06);
    }
    .stat { text-align: center; }
    .stat-num { display: block; font-size: 1.6rem; font-weight: 800; color: #a78bfa; }
    .stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px; }
    .stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.1); }

    /* Features */
    .features {
      padding: 5rem 2rem;
      background: linear-gradient(180deg, #0f0c29 0%, #1a1a3e 100%);
    }
    .section-header { text-align: center; margin-bottom: 3rem; }
    .section-badge {
      display: inline-block;
      background: rgba(74,222,128,0.1);
      color: #4ade80;
      padding: 0.3rem 1rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .section-header h2 { font-size: 2rem; font-weight: 800; margin: 0 0 0.5rem; }
    .section-header p { color: rgba(255,255,255,0.5); }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      max-width: 1100px;
      margin: 0 auto;
    }
    .feature-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 2rem;
      transition: all 0.3s;
    }
    .feature-card:hover {
      transform: translateY(-4px);
      border-color: rgba(102,126,234,0.3);
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .feature-icon { font-size: 2.2rem; display: block; margin-bottom: 1rem; }
    .feature-card h3 { font-size: 1.1rem; font-weight: 700; margin: 0 0 0.5rem; }
    .feature-card p { color: rgba(255,255,255,0.5); font-size: 0.88rem; line-height: 1.6; margin: 0; }

    /* CTA */
    .cta {
      padding: 5rem 2rem;
      background: linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1));
    }
    .cta-content { text-align: center; max-width: 600px; margin: 0 auto; }
    .cta-content h2 { font-size: 2rem; font-weight: 800; margin: 0 0 1rem; }
    .cta-content p { color: rgba(255,255,255,0.6); margin-bottom: 2rem; line-height: 1.6; }

    /* Footer */
    .footer {
      padding: 2rem;
      border-top: 1px solid rgba(255,255,255,0.06);
      background: #090720;
    }
    .footer-content {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .footer-brand { color: rgba(255,255,255,0.6); font-size: 0.9rem; }
    .footer-links { display: flex; gap: 1.5rem; }
    .footer-links a { color: rgba(255,255,255,0.5); text-decoration: none; font-size: 0.85rem; }
    .footer-links a:hover { color: white; }
    .copyright { color: rgba(255,255,255,0.3); font-size: 0.8rem; margin: 0; }

    @media (max-width: 768px) {
      .navbar { padding: 1rem 1.5rem; }
      .nav-links { gap: 0.3rem; }
      .hero h1 { font-size: 2rem; }
      .hero-stats { flex-direction: column; gap: 1rem; }
      .stat-divider { width: 40px; height: 1px; }
    }
  `]
})
export class LandingComponent {
  private authService = inject(AuthService);

  get isLoggedIn(): boolean {
    return !!this.authService.getToken();
  }

  features = [
    { icon: '🏧', title: 'Account Management', desc: 'View and manage your bank accounts with detailed information including account type, branch details, and IFSC codes.' },
    { icon: '💸', title: 'Real-Time Transactions', desc: 'Create and track transactions instantly with WebSocket-powered live updates. See credits and debits as they happen.' },
    { icon: '💳', title: 'Card Management', desc: 'Manage your credit and debit cards, track spending limits, available balance, and total due amounts in one place.' },
    { icon: '🔒', title: 'Secure Authentication', desc: 'Bank-grade JWT authentication with encrypted passwords ensures your financial data stays protected at all times.' },
    { icon: '📊', title: 'Live Balance Tracking', desc: 'Watch your account balance update in real-time as transactions are processed with our live dashboard indicators.' },
    { icon: '🌐', title: 'Modern Interface', desc: 'Beautiful, responsive design that works flawlessly across desktop and mobile devices for banking on the go.' }
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  logout() {
    this.authService.logout();
  }
}
