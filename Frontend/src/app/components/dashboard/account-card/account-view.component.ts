import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';

@Component({
    selector: 'app-account-view',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-header">
      <h2>🏧 Account Details</h2>
      <p>Your account information at a glance</p>
    </div>

    <div class="account-grid" *ngIf="account">
      <!-- Main Card -->
      <div class="account-main-card">
        <div class="card-bg"></div>
        <div class="card-content">
          <div class="card-label">SAVINGS ACCOUNT</div>
          <div class="account-number">{{ account.accountNumber }}</div>
          <div class="balance-row">
            <div>
              <span class="balance-label">Current Balance</span>
              <span class="balance-amount">{{ account.balance | currency:'INR' }}</span>
            </div>
          </div>
          <div class="card-bottom">
            <span>{{ username }}</span>
            <span>{{ account.accountType }}</span>
          </div>
        </div>
      </div>

      <!-- Details Grid -->
      <div class="details-grid">
        <div class="detail-card">
          <span class="detail-icon">👤</span>
          <div>
            <span class="detail-label">Account Holder</span>
            <span class="detail-value">{{ username }}</span>
          </div>
        </div>
        <div class="detail-card">
          <span class="detail-icon">🔢</span>
          <div>
            <span class="detail-label">Account Number</span>
            <span class="detail-value mono">{{ account.accountNumber }}</span>
          </div>
        </div>
        <div class="detail-card">
          <span class="detail-icon">🏷️</span>
          <div>
            <span class="detail-label">Account Type</span>
            <span class="detail-value">{{ account.accountType }}</span>
          </div>
        </div>
        <div class="detail-card">
          <span class="detail-icon">🏢</span>
          <div>
            <span class="detail-label">Branch Address</span>
            <span class="detail-value">{{ account.branchAddress }}</span>
          </div>
        </div>
        <div class="detail-card">
          <span class="detail-icon">🔑</span>
          <div>
            <span class="detail-label">IFSC Code</span>
            <span class="detail-value mono">{{ account.ifscCode }}</span>
          </div>
        </div>
        <div class="detail-card">
          <span class="detail-icon">💰</span>
          <div>
            <span class="detail-label">Available Balance</span>
            <span class="detail-value balance-green">{{ account.balance | currency:'INR' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="!account">Loading account details...</div>
  `,
    styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h2 { color: white; font-size: 1.5rem; font-weight: 700; margin: 0 0 0.3rem; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }

    .account-grid { display: flex; flex-direction: column; gap: 1.5rem; }

    .account-main-card {
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 20px;
      padding: 2rem;
      position: relative;
      overflow: hidden;
      color: white;
    }
    .card-bg {
      position: absolute;
      top: -50%;
      right: -20%;
      width: 300px;
      height: 300px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
    }
    .card-content { position: relative; z-index: 1; }
    .card-label { font-size: 0.7rem; letter-spacing: 2px; opacity: 0.7; margin-bottom: 1rem; }
    .account-number { font-size: 1.5rem; font-weight: 700; letter-spacing: 3px; font-family: 'Courier New', monospace; margin-bottom: 1.5rem; }
    .balance-row { margin-bottom: 1.5rem; }
    .balance-label { display: block; font-size: 0.75rem; opacity: 0.7; margin-bottom: 0.2rem; }
    .balance-amount { font-size: 1.8rem; font-weight: 800; }
    .card-bottom { display: flex; justify-content: space-between; font-size: 0.85rem; opacity: 0.8; }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1rem;
    }
    .detail-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      padding: 1.2rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      transition: all 0.2s;
    }
    .detail-card:hover { border-color: rgba(102,126,234,0.3); }
    .detail-icon { font-size: 1.5rem; }
    .detail-label { display: block; color: rgba(255,255,255,0.4); font-size: 0.75rem; font-weight: 500; margin-bottom: 0.2rem; }
    .detail-value { display: block; color: white; font-size: 0.95rem; font-weight: 600; }
    .mono { font-family: 'Courier New', monospace; letter-spacing: 1px; }
    .balance-green { color: #4ade80; }

    .loading { color: rgba(255,255,255,0.4); text-align: center; padding: 3rem; }
  `]
})
export class AccountViewComponent implements OnInit {
    apiService = inject(ApiService);
    account: any;
    username = '';

    ngOnInit() {
        // Get username from token
        const token = localStorage.getItem('auth_token');
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                this.username = payload.sub;
            } catch { this.username = 'User'; }
        }

        this.apiService.getAccount().subscribe(data => this.account = data);
    }
}
