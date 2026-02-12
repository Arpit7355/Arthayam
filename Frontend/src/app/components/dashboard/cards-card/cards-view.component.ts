import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-cards-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="header-content">
        <div>
          <h2>💳 My Cards</h2>
          <p>Manage your credit and debit cards</p>
        </div>
        <button class="btn-add-card" (click)="showAddCardModal = true">+ Add New Card</button>
      </div>
    </div>

    <!-- Total Due -->
    <div class="due-banner">
      <div>
        <span class="due-label">Total Due Amount</span>
        <span class="due-amount">{{ totalDue | currency:'INR' }}</span>
      </div>
    </div>

    <!-- Cards Grid -->
    <div class="cards-grid">
      <div class="card-item" *ngFor="let c of cards">
        <div class="card-visual" [class.credit]="c.cardType === 'Credit'" [class.debit]="c.cardType !== 'Credit'"
             [class.visa]="c.cardNetwork === 'Visa'" [class.mastercard]="c.cardNetwork === 'Mastercard'" [class.rupay]="c.cardNetwork === 'Rupay'">
          <div class="card-visual-bg"></div>
          <div class="card-visual-content">
            <div class="card-top">
              <span class="card-type-label">{{ c.cardType }}</span>
              <span class="card-network">{{ c.cardNetwork }}</span>
            </div>
            <div class="card-chip">
              <span class="chip-icon">💳</span>
              <span class="contactless-icon">)))</span>
            </div>
            <div class="card-number">{{ c.cardNumber || '•••• •••• •••• ••••' }}</div>
            <div class="card-bottom">
              <div class="card-holder">
                <span class="label">Card Holder</span>
                <span class="value">{{ c.cardName }}</span>
              </div>
              <div class="card-expiry">
                <span class="label">Expires</span>
                <span class="value">{{ c.expiryDate || '12/28' }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="card-actions-bar">
           <div class="cvv-section">
             <span class="cvv-label">CVV:</span>
             <span class="cvv-value">{{ c.showCvv ? c.cvv : '***' }}</span>
             <button class="btn-icon" (click)="c.showCvv = !c.showCvv" title="Toggle CVV">
               {{ c.showCvv ? '👁️' : '👁️‍🗨️' }}
             </button>
           </div>
           <button class="btn-pay-small" (click)="openPayModal(c)">Pay Now ⚡</button>
        </div>

        <div class="card-details">
          <div class="detail-row">
            <span class="detail-label">Total Limit</span>
            <span class="detail-value">{{ c.totalLimit | currency:'INR' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Amount Used</span>
            <span class="detail-value used">{{ c.amountUsed | currency:'INR' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Available</span>
            <span class="detail-value available">{{ c.availableAmount | currency:'INR' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Due Amount</span>
            <span class="detail-value due">{{ c.totalDueAmount | currency:'INR' }}</span>
          </div>
          <!-- Usage Bar -->
          <div class="usage-bar">
            <div class="usage-fill" [style.width.%]="(c.amountUsed / c.totalLimit) * 100"></div>
          </div>
          <span class="usage-text">{{ ((c.amountUsed / c.totalLimit) * 100).toFixed(0) }}% of limit used</span>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="cards.length === 0">Loading cards...</div>

    <!-- Add Card Modal -->
    <div class="modal-overlay" *ngIf="showAddCardModal">
      <div class="modal-content">
        <h3>Add New Card</h3>
        <form (ngSubmit)="submitAddCard()">
          <div class="form-group">
            <label>Card Network</label>
            <select [(ngModel)]="newCard.cardNetwork" name="network">
              <option value="Visa">Visa</option>
              <option value="Mastercard">Mastercard</option>
              <option value="Rupay">RuPay</option>
            </select>
          </div>
          <div class="form-group">
            <label>Card Type</label>
            <select [(ngModel)]="newCard.cardType" name="type">
              <option value="Credit">Credit Card</option>
              <option value="Debit">Debit Card</option>
            </select>
          </div>
          <div class="form-group">
            <label>Name on Card</label>
            <input type="text" [(ngModel)]="newCard.cardName" name="name" placeholder="JOHN DOE" required>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" (click)="showAddCardModal = false">Cancel</button>
            <button type="submit" class="btn-confirm">Create Card</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Pay Modal -->
    <div class="modal-overlay" *ngIf="showPayModal">
      <div class="modal-content">
        <h3>Pay with {{ selectedCard?.cardNetwork }} {{ selectedCard?.cardType }}</h3>
        <p class="modal-subtitle">Available Balance: {{ selectedCard?.availableAmount | currency:'INR' }}</p>
        <form (ngSubmit)="submitPayment()">
          <div class="form-group">
            <label>Merchant / Description</label>
            <input type="text" [(ngModel)]="payment.description" name="desc" placeholder="e.g. Netflix, Amazon" required>
          </div>
          <div class="form-group">
            <label>Amount (INR)</label>
            <input type="number" [(ngModel)]="payment.amount" name="amount" placeholder="0.00" required>
          </div>
          <div class="form-group">
            <label>CVV Verification</label>
            <input type="password" [(ngModel)]="payment.cvv" name="cvv" placeholder="***" maxlength="3" required>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" (click)="showPayModal = false">Cancel</button>
            <button type="submit" class="btn-confirm">Pay Now</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 1.5rem; }
    .header-content { display: flex; justify-content: space-between; align-items: center; }
    .page-header h2 { color: white; font-size: 1.5rem; font-weight: 700; margin: 0 0 0.3rem; }
    .page-header p { color: rgba(255,255,255,0.4); margin: 0; font-size: 0.9rem; }
    
    .btn-add-card {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 8px;
      cursor: pointer; font-weight: 600; font-size: 0.9rem; transition: transform 0.2s;
    }
    .btn-add-card:hover { transform: translateY(-2px); }

    .due-banner {
      background: rgba(248,113,113,0.08); border: 1px solid rgba(248,113,113,0.15);
      border-radius: 14px; padding: 1.2rem 1.5rem; margin-bottom: 1.5rem;
      display: flex; justify-content: space-between; align-items: center;
    }
    .due-label { display: block; color: rgba(255,255,255,0.5); font-size: 0.8rem; margin-bottom: 0.2rem; }
    .due-amount { color: #f87171; font-size: 1.5rem; font-weight: 800; font-family: 'Courier New', monospace; }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
      gap: 1.5rem;
    }
    .card-item {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; overflow: hidden; transition: all 0.3s;
    }
    .card-item:hover { border-color: rgba(102,126,234,0.3); transform: translateY(-2px); }

    .card-visual {
      padding: 1.5rem; position: relative; overflow: hidden; height: 180px;
      display: flex; flex-direction: column; justify-content: space-between;
    }
    .card-visual.credit { background: linear-gradient(135deg, #f59e0b, #d97706); } /* Gold/Amber */
    .card-visual.debit { background: linear-gradient(135deg, #0ea5e9, #2563eb); } /* Blue */
    .card-visual.visa { background: linear-gradient(135deg, #1a1a5e, #16213e); } /* Dark Blue */
    .card-visual.mastercard { background: linear-gradient(135deg, #3f3f46, #18181b); } /* Black/Grey */
    .card-visual.rupay { background: linear-gradient(135deg, #047857, #065f46); } /* Green */
    
    .card-visual-bg {
      position: absolute; top: -30%; right: -15%;
      width: 200px; height: 200px;
      background: rgba(255,255,255,0.1); border-radius: 50%;
    }
    .card-visual-content { position: relative; z-index: 1; color: white; display: flex; flex-direction: column; height: 100%; }
    
    .card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }
    .card-type-label { font-size: 0.7rem; font-weight: 700; opacity: 0.8; text-transform: uppercase; letter-spacing: 1px; }
    .card-network { font-weight: 800; font-style: italic; font-size: 1.1rem; }
    
    .card-chip { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; }
    .chip-icon { font-size: 1.8rem; }
    .contactless-icon { font-size: 1.2rem; transform: rotate(90deg); opacity: 0.8; }

    .card-number { font-size: 1.25rem; letter-spacing: 2px; font-family: 'Courier New', monospace; text-shadow: 0 2px 4px rgba(0,0,0,0.3); margin-top: auto; margin-bottom: 1rem; }
    
    .card-bottom { display: flex; justify-content: space-between; align-items: flex-end; }
    .card-holder, .card-expiry { display: flex; flex-direction: column; }
    .label { font-size: 0.55rem; opacity: 0.7; text-transform: uppercase; margin-bottom: 2px; }
    .value { font-size: 0.85rem; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; }

    .card-actions-bar {
      padding: 0.8rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.06);
      background: rgba(0,0,0,0.2); display: flex; justify-content: space-between; align-items: center;
    }
    .cvv-section { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: rgba(255,255,255,0.6); }
    .cvv-value { font-family: 'Courier New', monospace; font-weight: 700; color: white; min-width: 30px; }
    .btn-icon { background: none; border: none; cursor: pointer; padding: 2px; font-size: 1rem; opacity: 0.7; transition: opacity 0.2s; }
    .btn-icon:hover { opacity: 1; }
    
    .btn-pay-small {
      background: rgba(74,222,128,0.15); color: #4ade80; border: 1px solid rgba(74,222,128,0.3);
      padding: 0.3rem 0.8rem; border-radius: 6px; font-size: 0.75rem; font-weight: 700; cursor: pointer; transition: all 0.2s;
    }
    .btn-pay-small:hover { background: #4ade80; color: #000; }

    .card-details { padding: 1.2rem 1.5rem; }
    .detail-row {
      display: flex; justify-content: space-between;
      padding: 0.4rem 0; border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .detail-row:last-of-type { border-bottom: none; }
    .detail-label { color: rgba(255,255,255,0.4); font-size: 0.82rem; }
    .detail-value { color: white; font-size: 0.82rem; font-weight: 600; }
    .used { color: #f87171; }
    .available { color: #4ade80; }
    .due { color: #fbbf24; }

    .usage-bar {
      height: 6px; background: rgba(255,255,255,0.1);
      border-radius: 3px; margin-top: 0.8rem; overflow: hidden;
    }
    .usage-fill {
      height: 100%; border-radius: 3px;
      background: linear-gradient(90deg, #4ade80, #f59e0b, #f87171);
      transition: width 0.5s ease;
    }
    .usage-text { display: block; color: rgba(255,255,255,0.4); font-size: 0.72rem; margin-top: 0.3rem; text-align: right; }

    .loading { color: rgba(255,255,255,0.4); text-align: center; padding: 3rem; }

    /* Modal Styles */
    .modal-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
      display: flex; align-items: center; justify-content: center; z-index: 1000;
    }
    .modal-content {
      background: #1a1a2e; border: 1px solid rgba(255,255,255,0.1);
      padding: 2rem; border-radius: 16px; width: 90%; max-width: 400px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    }
    .modal-content h3 { color: white; margin: 0 0 0.5rem; }
    .modal-subtitle { color: rgba(255,255,255,0.5); font-size: 0.9rem; margin: 0 0 1.5rem; }
    
    .form-group { margin-bottom: 1.2rem; }
    .form-group label { display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-bottom: 0.4rem; }
    .form-group input, .form-group select {
      width: 100%; padding: 0.8rem; background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;
      color: white; font-size: 0.95rem; outline: none;
    }
    .form-group input:focus, .form-group select:focus { border-color: #667eea; }
    
    .modal-actions { display: flex; gap: 1rem; margin-top: 1.5rem; }
    .btn-cancel {
      flex: 1; padding: 0.8rem; background: transparent; border: 1px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.7); border-radius: 8px; cursor: pointer;
    }
    .btn-confirm {
      flex: 1; padding: 0.8rem; background: linear-gradient(135deg, #667eea, #764ba2);
      border: none; color: white; border-radius: 8px; font-weight: 600; cursor: pointer;
    }
  `]
})
export class CardsViewComponent implements OnInit {
  apiService = inject(ApiService);
  cards: any[] = [];

  // Add Card Modal
  showAddCardModal = false;
  newCard = { cardNetwork: 'Visa', cardType: 'Credit', cardName: '' };

  // Pay Modal
  showPayModal = false;
  selectedCard: any = null;
  payment = { amount: null, cvv: '', description: '' };

  get totalDue(): number {
    return this.cards.reduce((sum, c) => sum + (c.totalDueAmount || 0), 0);
  }

  ngOnInit() {
    this.loadCards();
  }

  loadCards() {
    this.apiService.getCards().subscribe(data => this.cards = data);
  }

  submitAddCard() {
    this.apiService.addCard(this.newCard).subscribe({
      next: (res) => {
        this.loadCards();
        this.showAddCardModal = false;
        this.newCard = { cardNetwork: 'Visa', cardType: 'Credit', cardName: '' };
      },
      error: (err) => alert('Failed to create card')
    });
  }

  openPayModal(card: any) {
    this.selectedCard = card;
    this.payment = { amount: null, cvv: '', description: '' };
    this.showPayModal = true;
  }

  submitPayment() {
    if (!this.selectedCard) return;

    const payload = {
      cardId: this.selectedCard.id,
      amount: this.payment.amount,
      cvv: this.payment.cvv,
      description: this.payment.description
    };

    this.apiService.payWithCard(payload as any).subscribe({
      next: (res) => {
        alert('Payment Successful! ✅');
        this.loadCards();
        this.showPayModal = false;
      },
      error: (err) => {
        console.error(err);
        alert('Payment Failed: ' + (err.error || 'Unknown error'));
      }
    });
  }
}
