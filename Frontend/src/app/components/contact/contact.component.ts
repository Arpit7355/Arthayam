import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-brand">
        <span>🏦</span>
        <span class="brand-text">Arthayam</span>
      </div>
      <div class="nav-links">
        <a routerLink="/" class="nav-link">Home</a>
        <a routerLink="/contact" class="nav-link active">Contact Us</a>
        <ng-container *ngIf="isLoggedIn; else guestLinks">
          <a routerLink="/dashboard" class="nav-btn signup-btn">Dashboard</a>
          <a (click)="logout()" class="nav-btn" style="cursor:pointer">Logout</a>
        </ng-container>
        <ng-template #guestLinks>
          <a routerLink="/login" class="nav-btn">Login</a>
        </ng-template>
      </div>
    </nav>

    <div class="contact-page">
      <div class="contact-header">
        <span class="badge">📬 Get in Touch</span>
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div class="contact-grid">
        <!-- Contact Form -->
        <div class="contact-card form-card">
          <h3>Send a Message</h3>
          <form (ngSubmit)="submitForm()">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" [(ngModel)]="form.name" name="name" placeholder="John Doe" required>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" [(ngModel)]="form.email" name="email" placeholder="john@example.com" required>
            </div>
            <div class="form-group">
              <label>Subject</label>
              <input type="text" [(ngModel)]="form.subject" name="subject" placeholder="How can we help?">
            </div>
            <div class="form-group">
              <label>Message</label>
              <textarea [(ngModel)]="form.message" name="message" placeholder="Write your message here..." rows="4" required></textarea>
            </div>
            <button type="submit" class="btn-submit">Send Message →</button>
            <p class="success" *ngIf="submitted">✅ Message sent! We'll get back to you soon.</p>
          </form>
        </div>

        <!-- Contact Info -->
        <div class="contact-info">
          <div class="info-card">
            <span class="info-icon">📍</span>
            <h4>Office Address</h4>
            <p>123 Financial District<br>Mumbai, Maharashtra 400001</p>
          </div>
          <div class="info-card">
            <span class="info-icon">📞</span>
            <h4>Phone Number</h4>
            <p>+91 1800-123-4567<br>Mon - Fri, 9AM - 6PM IST</p>
          </div>
          <div class="info-card">
            <span class="info-icon">✉️</span>
            <h4>Email</h4>
            <p>support&#64;arthayam.com<br>response within 24 hours</p>
          </div>
          <div class="info-card">
            <span class="info-icon">💬</span>
            <h4>Live Chat</h4>
            <p>Available 24/7 for<br>premium account holders</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2026 Arthayam — Bank Management System. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    :host { display: block; background: #0f0c29; color: white; min-height: 100vh; }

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
    .nav-links { display: flex; align-items: center; gap: 0.5rem; }
    .nav-link {
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .nav-link:hover, .nav-link.active { color: white; }
    .nav-btn {
      text-decoration: none;
      color: white;
      padding: 0.5rem 1.2rem;
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .nav-btn:hover { border-color: rgba(255,255,255,0.5); }
    .signup-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border: none;
    }
    .signup-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(102,126,234,0.3); }

    .contact-page { padding: 7rem 2rem 3rem; max-width: 1100px; margin: 0 auto; }
    .contact-header { text-align: center; margin-bottom: 3rem; }
    .badge {
      display: inline-block;
      background: rgba(102,126,234,0.15);
      color: #a78bfa;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .contact-header h1 { font-size: 2.5rem; font-weight: 800; margin: 0 0 0.8rem; }
    .contact-header p { color: rgba(255,255,255,0.5); max-width: 500px; margin: 0 auto; }

    .contact-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; }
    .contact-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px;
      padding: 2rem;
    }
    .form-card h3 { color: white; margin: 0 0 1.5rem; font-size: 1.2rem; }
    .form-group { margin-bottom: 1rem; }
    label {
      display: block;
      color: rgba(255,255,255,0.6);
      font-size: 0.82rem;
      font-weight: 600;
      margin-bottom: 0.3rem;
    }
    input, textarea {
      width: 100%;
      padding: 0.7rem 0.9rem;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px;
      color: white;
      font-size: 0.88rem;
      outline: none;
      box-sizing: border-box;
      font-family: inherit;
      transition: border-color 0.3s;
    }
    input:focus, textarea:focus { border-color: #667eea; }
    input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.3); }
    textarea { resize: vertical; }
    .btn-submit {
      width: 100%;
      padding: 0.8rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 0.5rem;
    }
    .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(102,126,234,0.4); }
    .success {
      color: #4ade80;
      text-align: center;
      margin-top: 1rem;
      font-size: 0.85rem;
      padding: 0.5rem;
      background: rgba(74,222,128,0.1);
      border-radius: 8px;
    }

    .contact-info { display: flex; flex-direction: column; gap: 1rem; }
    .info-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      padding: 1.2rem;
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: all 0.2s;
    }
    .info-card:hover { border-color: rgba(102,126,234,0.3); }
    .info-icon { font-size: 1.5rem; }
    .info-card h4 { margin: 0 0 0.3rem; font-size: 0.95rem; font-weight: 700; }
    .info-card p { color: rgba(255,255,255,0.5); font-size: 0.82rem; line-height: 1.5; margin: 0; }

    .footer {
      padding: 1.5rem 2rem;
      text-align: center;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .footer p { color: rgba(255,255,255,0.3); font-size: 0.8rem; margin: 0; }

    @media (max-width: 768px) {
      .contact-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  private authService = inject(AuthService);
  form = { name: '', email: '', subject: '', message: '' };
  submitted = false;

  get isLoggedIn(): boolean {
    return !!this.authService.getToken();
  }

  submitForm() {
    this.submitted = true;
    this.form = { name: '', email: '', subject: '', message: '' };
    setTimeout(() => this.submitted = false, 5000);
  }

  logout() {
    this.authService.logout();
  }
}
