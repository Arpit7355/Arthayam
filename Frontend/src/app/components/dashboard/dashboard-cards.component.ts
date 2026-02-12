import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-account-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" *ngIf="account">
      <div class="card-header">
        <h3>🏧 Account Details</h3>
      </div>
      <div class="card-body">
        <div class="detail-row">
          <span class="label">Name</span>
          <span class="value">{{ username }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Account Number</span>
          <span class="value mono">{{ account.accountNumber }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Type</span>
          <span class="value badge">{{ account.accountType }}</span>
        </div>
        <div class="detail-row">
          <span class="label">Branch</span>
          <span class="value">{{ account.branchAddress }}</span>
        </div>
        <div class="detail-row">
          <span class="label">IFSC</span>
          <span class="value mono">{{ account.ifscCode }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(145deg, rgba(26,26,46,0.9), rgba(22,33,62,0.9));
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      padding: 1.5rem;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
    .card-header h3 {
      margin: 0 0 1.2rem 0;
      color: #a78bfa;
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.6rem 0;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .detail-row:last-child { border-bottom: none; }
    .label {
      color: rgba(255,255,255,0.5);
      font-size: 0.85rem;
      font-weight: 500;
    }
    .value {
      color: rgba(255,255,255,0.9);
      font-weight: 600;
    }
    .mono { font-family: 'Courier New', monospace; letter-spacing: 1px; }
    .badge {
      background: rgba(167,139,250,0.15);
      color: #a78bfa;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      font-size: 0.8rem;
    }
  `]
})
export class AccountCardComponent {
  @Input() account: any;
  @Input() username: string = '';
}

@Component({
  selector: 'app-balance-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <div class="card-header">
        <h3>💰 Balance & Transactions</h3>
        <div class="live-badge" *ngIf="isConnected">
          <span class="pulse-dot"></span> LIVE
        </div>
      </div>

      <div class="balance-display">
        <span class="balance-label">Current Balance</span>
        <h2 [class.balance-positive]="currentBalance > 0">{{ currentBalance | currency:'INR' }}</h2>
      </div>

      <!-- New Transaction Form -->
      <div class="new-txn-section">
        <button class="new-txn-toggle" (click)="showForm = !showForm">
          {{ showForm ? '✕ Cancel' : '+ New Transaction' }}
        </button>
        <div class="txn-form" *ngIf="showForm">
          <div class="form-row">
            <input
              type="text"
              placeholder="Summary (e.g., Grocery Shopping)"
              [(ngModel)]="txnSummary"
              class="form-input"
            />
          </div>
          <div class="form-row inline">
            <input
              type="number"
              placeholder="Amount"
              [(ngModel)]="txnAmount"
              class="form-input small"
              min="1"
            />
            <select [(ngModel)]="txnType" class="form-select">
              <option value="DEBIT">Debit</option>
              <option value="CREDIT">Credit</option>
            </select>
            <button class="submit-btn" (click)="submitTransaction()" [disabled]="!txnSummary || !txnAmount">
              Send
            </button>
          </div>
        </div>
      </div>

      <!-- Transactions Table -->
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Summary</th>
              <th>Credit</th>
              <th>Debit</th>
              <th>Closing</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let t of transactions; let i = index"
                [class.new-row]="i === 0 && justAdded"
                class="txn-row">
              <td class="date-col">{{ t.transactionDate | date:'short' }}</td>
              <td>{{ t.summary }}</td>
              <td class="credit">{{ t.credit ? (t.credit | currency:'INR') : '-' }}</td>
              <td class="debit">{{ t.debit ? (t.debit | currency:'INR') : '-' }}</td>
              <td class="closing">{{ t.closingBalance | currency:'INR' }}</td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="transactions.length === 0" class="empty-state">
          No transactions yet.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(145deg, rgba(26,26,46,0.9), rgba(22,33,62,0.9));
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      padding: 1.5rem;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .card-header h3 {
      margin: 0;
      color: #4ade80;
      font-size: 1.1rem;
      font-weight: 700;
    }
    .live-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(74,222,128,0.1);
      color: #4ade80;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 1px;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #4ade80;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(74,222,128,0.7); }
      50% { opacity: 0.7; box-shadow: 0 0 0 6px rgba(74,222,128,0); }
    }
    .balance-display {
      text-align: center;
      padding: 1.2rem 0;
      margin-bottom: 0.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .balance-label { color: rgba(255,255,255,0.4); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }
    .balance-display h2 {
      margin: 0.3rem 0 0;
      font-size: 2rem;
      font-weight: 800;
      color: rgba(255,255,255,0.9);
      font-family: 'Courier New', monospace;
    }
    .balance-positive { color: #4ade80 !important; }

    /* New Transaction Form */
    .new-txn-section { margin: 1rem 0; }
    .new-txn-toggle {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 0.6rem 1.2rem;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.85rem;
      transition: all 0.3s;
    }
    .new-txn-toggle:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(102,126,234,0.4); }
    .txn-form {
      margin-top: 1rem;
      padding: 1rem;
      background: rgba(255,255,255,0.03);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.06);
      animation: slideDown 0.3s ease;
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .form-row { margin-bottom: 0.7rem; }
    .form-row.inline { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0; }
    .form-input {
      flex: 1;
      padding: 0.6rem 0.8rem;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      color: white;
      font-size: 0.85rem;
      width: 100%;
      box-sizing: border-box;
    }
    .form-input.small { max-width: 140px; }
    .form-input:focus { outline: none; border-color: #667eea; }
    .form-select {
      padding: 0.6rem;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      color: white;
      font-size: 0.85rem;
    }
    .form-select option { background: #1a1a2e; color: white; }
    .submit-btn {
      padding: 0.6rem 1.2rem;
      background: #4ade80;
      color: #1a1a2e;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      font-size: 0.85rem;
      transition: all 0.2s;
    }
    .submit-btn:hover { background: #22c55e; }
    .submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }

    /* Table */
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th {
      padding: 0.7rem;
      text-align: left;
      border-bottom: 2px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.5);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .txn-row {
      transition: background 0.3s;
    }
    .txn-row:hover { background: rgba(255,255,255,0.03); }
    td {
      padding: 0.6rem 0.7rem;
      border-bottom: 1px solid rgba(255,255,255,0.04);
      color: rgba(255,255,255,0.8);
      font-size: 0.85rem;
    }
    .date-col { color: rgba(255,255,255,0.4); font-size: 0.8rem; }
    .credit { color: #4ade80; font-weight: 600; }
    .debit { color: #f87171; font-weight: 600; }
    .closing { color: rgba(255,255,255,0.6); font-family: 'Courier New', monospace; }
    .empty-state { text-align: center; padding: 2rem; color: rgba(255,255,255,0.3); }

    /* New row animation */
    .new-row {
      animation: flashIn 1s ease;
    }
    @keyframes flashIn {
      0% { background: rgba(74,222,128,0.3); transform: translateX(-10px); }
      50% { background: rgba(74,222,128,0.1); }
      100% { background: transparent; transform: translateX(0); }
    }
  `]
})
export class BalanceCardComponent {
  @Input() currentBalance: number = 0;
  @Input() transactions: any[] = [];
  @Input() isConnected: boolean = false;
  @Output() newTransaction = new EventEmitter<{ summary: string; amount: number; type: string }>();

  showForm = false;
  justAdded = false;
  txnSummary = '';
  txnAmount: number | null = null;
  txnType = 'DEBIT';

  ngOnChanges() {
    // Trigger animation when new transaction arrives
    if (this.transactions.length > 0) {
      this.justAdded = true;
      setTimeout(() => this.justAdded = false, 1200);
    }
  }

  submitTransaction() {
    if (!this.txnSummary || !this.txnAmount) return;
    this.newTransaction.emit({
      summary: this.txnSummary,
      amount: this.txnAmount,
      type: this.txnType
    });
    this.txnSummary = '';
    this.txnAmount = null;
    this.showForm = false;
  }
}

@Component({
  selector: 'app-cards-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="card-header">
        <h3>💳 My Cards</h3>
      </div>
      <div class="total-due">
        <span class="due-label">Total Due Amount</span>
        <span class="due-value">{{ totalDue | currency:'INR' }}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Card Name</th>
            <th>Limit</th>
            <th>Used</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of cards" class="card-row">
            <td>
              <span class="card-type-badge" [class.credit-type]="c.cardType === 'Credit'">
                {{ c.cardType }}
              </span>
            </td>
            <td class="card-name">{{ c.cardName }}</td>
            <td>{{ c.totalLimit | currency:'INR' }}</td>
            <td class="used">{{ c.amountUsed | currency:'INR' }}</td>
            <td class="available">{{ c.availableAmount | currency:'INR' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(145deg, rgba(26,26,46,0.9), rgba(22,33,62,0.9));
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.08);
      padding: 1.5rem;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
    .card-header { margin-bottom: 1rem; }
    .card-header h3 {
      margin: 0;
      color: #f59e0b;
      font-size: 1.1rem;
      font-weight: 700;
    }
    .total-due {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.8rem 1rem;
      background: rgba(248,113,113,0.08);
      border-radius: 10px;
      margin-bottom: 1rem;
    }
    .due-label { color: rgba(255,255,255,0.5); font-size: 0.85rem; }
    .due-value { color: #f87171; font-weight: 700; font-size: 1.1rem; font-family: 'Courier New', monospace; }

    table { width: 100%; border-collapse: collapse; }
    th {
      padding: 0.7rem;
      text-align: left;
      border-bottom: 2px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.5);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .card-row:hover { background: rgba(255,255,255,0.03); }
    td {
      padding: 0.6rem 0.7rem;
      border-bottom: 1px solid rgba(255,255,255,0.04);
      color: rgba(255,255,255,0.8);
      font-size: 0.85rem;
    }
    .card-type-badge {
      background: rgba(255,255,255,0.08);
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .credit-type { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .card-name { font-weight: 600; }
    .used { color: #f87171; }
    .available { color: #4ade80; }
  `]
})
export class CardsCardComponent {
  @Input() cards: any[] = [];
  get totalDue(): number {
    return this.cards.reduce((sum, c) => sum + (c.totalDueAmount || 0), 0);
  }
}
