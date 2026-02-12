import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { WebsocketService } from '../../../services/websocket.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-transactions-view',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h2>💸 Balance & Transactions</h2>
        <p>View your transaction history and create new transfers</p>
      </div>
      <div class="live-badge" *ngIf="wsConnected">
        <span class="pulse-dot"></span> LIVE
      </div>
    </div>

    <!-- Balance -->
    <div class="balance-card">
      <span class="balance-label">Current Balance</span>
      <h2 class="balance-amount">{{ currentBalance | currency:'INR' }}</h2>
    </div>

    <!-- New Transaction Form -->
    <div class="new-txn-section">
      <button class="new-txn-toggle" (click)="showForm = !showForm">
        {{ showForm ? '✕ Cancel' : '+ New Transaction' }}
      </button>
      <div class="txn-form" *ngIf="showForm">
        <div class="form-row">
          <input type="text" placeholder="Summary (e.g., Grocery Shopping)" [(ngModel)]="txnSummary" class="form-input">
        </div>
        <div class="form-row inline">
          <input type="number" placeholder="Amount" [(ngModel)]="txnAmount" class="form-input small" min="1">
          <select [(ngModel)]="txnType" class="form-select">
            <option value="DEBIT">Debit</option>
            <option value="CREDIT">Credit</option>
          </select>
          <button class="submit-btn" (click)="submitTransaction()" [disabled]="!txnSummary || !txnAmount">Send</button>
        </div>
      </div>
    </div>

    <!-- Transactions Table -->
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Summary</th>
            <th>Credit</th>
            <th>Debit</th>
            <th>Closing Balance</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of transactions; let i = index" [class.new-row]="i === 0 && justAdded" class="txn-row">
            <td class="date-col">{{ t.transactionDate | date:'short' }}</td>
            <td>{{ t.summary }}</td>
            <td class="credit">{{ t.credit ? (t.credit | currency:'INR') : '-' }}</td>
            <td class="debit">{{ t.debit ? (t.debit | currency:'INR') : '-' }}</td>
            <td class="closing">{{ t.closingBalance | currency:'INR' }}</td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="transactions.length === 0" class="empty-state">No transactions yet.</div>
    </div>
  `,
    styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
    .page-header h2 { color: white; font-size: 1.5rem; font-weight: 700; margin: 0 0 0.3rem; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }
    .live-badge {
      display: flex; align-items: center; gap: 6px;
      background: rgba(74,222,128,0.1); color: #4ade80;
      padding: 5px 14px; border-radius: 20px;
      font-size: 0.7rem; font-weight: 700; letter-spacing: 1px;
    }
    .pulse-dot {
      width: 8px; height: 8px; border-radius: 50%; background: #4ade80;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(74,222,128,0.7); }
      50% { opacity: 0.7; box-shadow: 0 0 0 6px rgba(74,222,128,0); }
    }

    .balance-card {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 1.5rem; text-align: center; margin-bottom: 1.5rem;
    }
    .balance-label { color: rgba(255,255,255,0.4); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }
    .balance-amount { color: #4ade80; font-size: 2.2rem; font-weight: 800; margin: 0.3rem 0 0; font-family: 'Courier New', monospace; }

    .new-txn-section { margin-bottom: 1.5rem; }
    .new-txn-toggle {
      background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none;
      padding: 0.6rem 1.2rem; border-radius: 10px; cursor: pointer;
      font-weight: 600; font-size: 0.85rem; transition: all 0.3s;
    }
    .new-txn-toggle:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(102,126,234,0.4); }
    .txn-form {
      margin-top: 1rem; padding: 1rem;
      background: rgba(255,255,255,0.03); border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.06); animation: slideDown 0.3s ease;
    }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
    .form-row { margin-bottom: 0.7rem; }
    .form-row.inline { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0; }
    .form-input {
      flex: 1; padding: 0.6rem 0.8rem;
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px; color: white; font-size: 0.85rem; width: 100%; box-sizing: border-box;
    }
    .form-input.small { max-width: 140px; }
    .form-input:focus { outline: none; border-color: #667eea; }
    .form-select {
      padding: 0.6rem; background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;
      color: white; font-size: 0.85rem;
    }
    .form-select option { background: #1a1a2e; color: white; }
    .submit-btn {
      padding: 0.6rem 1.2rem; background: #4ade80; color: #1a1a2e; border: none;
      border-radius: 8px; cursor: pointer; font-weight: 700; font-size: 0.85rem; transition: all 0.2s;
    }
    .submit-btn:hover { background: #22c55e; }
    .submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }

    .table-card {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 1.5rem; overflow-x: auto;
    }
    table { width: 100%; border-collapse: collapse; }
    th {
      padding: 0.7rem; text-align: left;
      border-bottom: 2px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.5); font-size: 0.75rem;
      text-transform: uppercase; letter-spacing: 1px;
    }
    .txn-row { transition: background 0.3s; }
    .txn-row:hover { background: rgba(255,255,255,0.03); }
    td { padding: 0.6rem 0.7rem; border-bottom: 1px solid rgba(255,255,255,0.04); color: rgba(255,255,255,0.8); font-size: 0.85rem; }
    .date-col { color: rgba(255,255,255,0.4); font-size: 0.8rem; }
    .credit { color: #4ade80; font-weight: 600; }
    .debit { color: #f87171; font-weight: 600; }
    .closing { color: rgba(255,255,255,0.6); font-family: 'Courier New', monospace; }
    .empty-state { text-align: center; padding: 2rem; color: rgba(255,255,255,0.3); }
    .new-row { animation: flashIn 1s ease; }
    @keyframes flashIn {
      0% { background: rgba(74,222,128,0.3); transform: translateX(-10px); }
      50% { background: rgba(74,222,128,0.1); }
      100% { background: transparent; transform: translateX(0); }
    }
  `]
})
export class TransactionsViewComponent implements OnInit, OnDestroy {
    apiService = inject(ApiService);
    wsService = inject(WebsocketService);

    currentBalance = 0;
    transactions: any[] = [];
    wsConnected = false;
    justAdded = false;
    showForm = false;
    txnSummary = '';
    txnAmount: number | null = null;
    txnType = 'DEBIT';
    private wsSub: Subscription | null = null;
    private accountId: number | null = null;

    ngOnInit() {
        this.apiService.getAccount().subscribe(data => {
            if (data) {
                this.currentBalance = data.balance;
                this.accountId = data.id;
                this.connectWebSocket(data.id);
            }
        });
        this.apiService.getTransactions().subscribe(data => this.transactions = data);
    }

    connectWebSocket(accountId: number) {
        this.wsSub = this.wsService.connect(accountId).subscribe(transaction => {
            this.transactions = [transaction, ...this.transactions];
            this.currentBalance = transaction.closingBalance;
            this.justAdded = true;
            setTimeout(() => this.justAdded = false, 1200);
        });
        this.wsConnected = true;
    }

    submitTransaction() {
        if (!this.txnSummary || !this.txnAmount) return;
        this.apiService.createTransaction({
            summary: this.txnSummary,
            amount: this.txnAmount,
            type: this.txnType
        }).subscribe({ error: (err: any) => console.error('Transaction failed:', err) });
        this.txnSummary = '';
        this.txnAmount = null;
        this.showForm = false;
    }

    ngOnDestroy() {
        this.wsSub?.unsubscribe();
    }
}
