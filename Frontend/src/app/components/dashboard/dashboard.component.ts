import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { WebsocketService } from '../../services/websocket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-brand">
          <span class="brand-icon">🏦</span>
          <span class="brand-text">Arthayam</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/dashboard/account" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">🏧</span>
            <span>Account Details</span>
          </a>
          <a routerLink="/dashboard/transactions" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">💸</span>
            <span>Transactions</span>
          </a>
          <a routerLink="/dashboard/cards" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">💳</span>
            <span>My Cards</span>
          </a>
          <div class="nav-divider"></div>
          <a routerLink="/" class="nav-item">
            <span class="nav-icon">🏠</span>
            <span>Home</span>
          </a>
          <a routerLink="/contact" class="nav-item">
            <span class="nav-icon">📬</span>
            <span>Contact Us</span>
          </a>
        </nav>
        <div class="sidebar-footer">
          <div class="user-card">
            <span class="user-avatar">{{ initials }}</span>
            <div class="user-info">
              <span class="user-name">{{ username }}</span>
              <span class="user-role">User</span>
            </div>
          </div>
          <button class="logout-btn" (click)="logout()">
            Logout
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <header class="top-bar">
          <h1 class="page-title">Dashboard</h1>
          <div class="top-bar-right">
            <div class="live-indicator" *ngIf="wsConnected">
              <span class="pulse-dot"></span> Live
            </div>
          </div>
        </header>
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
    }

    /* Sidebar */
    .sidebar {
      width: 260px;
      background: rgba(15,12,41,0.95);
      border-right: 1px solid rgba(255,255,255,0.06);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      bottom: 0;
      left: 0;
      z-index: 10;
    }
    .sidebar-brand {
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .brand-icon { font-size: 1.5rem; }
    .brand-text { font-size: 1.3rem; font-weight: 800; color: white; letter-spacing: 1px; }

    .sidebar-nav {
      flex: 1;
      padding: 1rem 0.8rem;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.8rem 1rem;
      border-radius: 10px;
      color: rgba(255,255,255,0.6);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.2s;
    }
    .nav-item:hover {
      background: rgba(255,255,255,0.05);
      color: rgba(255,255,255,0.9);
    }
    .nav-item.active {
      background: linear-gradient(135deg, rgba(102,126,234,0.2), rgba(118,75,162,0.2));
      color: white;
      font-weight: 600;
      border: 1px solid rgba(102,126,234,0.2);
    }
    .nav-icon { font-size: 1.2rem; }
    .nav-divider { height: 1px; background: rgba(255,255,255,0.06); margin: 0.5rem 0; }

    .sidebar-footer {
      padding: 1rem;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .user-card {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      margin-bottom: 0.8rem;
    }
    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.85rem;
      color: white;
    }
    .user-info { display: flex; flex-direction: column; }
    .user-name { color: white; font-size: 0.85rem; font-weight: 600; }
    .user-role { color: rgba(255,255,255,0.4); font-size: 0.7rem; }
    .logout-btn {
      width: 100%;
      padding: 0.6rem;
      background: rgba(248,113,113,0.1);
      color: #f87171;
      border: 1px solid rgba(248,113,113,0.2);
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.82rem;
      transition: all 0.2s;
    }
    .logout-btn:hover { background: #dc3545; color: white; border-color: #dc3545; }

    /* Main Content */
    .main-content {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
    }
    .top-bar {
      padding: 1.2rem 2rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(15,12,41,0.5);
      backdrop-filter: blur(10px);
    }
    .page-title { color: white; font-size: 1.3rem; font-weight: 700; margin: 0; }
    .top-bar-right { display: flex; align-items: center; gap: 1rem; }
    .live-indicator {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(74,222,128,0.1);
      color: #4ade80;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 700;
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

    .content-area {
      flex: 1;
      padding: 2rem;
      overflow-y: auto;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  authService = inject(AuthService);
  apiService = inject(ApiService);
  wsService = inject(WebsocketService);

  username = '';
  initials = '';
  wsConnected = false;
  private wsSub: Subscription | null = null;

  ngOnInit() {
    const token = this.authService.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.username = payload.sub;
        this.initials = this.username.charAt(0).toUpperCase();
      } catch {
        this.username = 'User';
        this.initials = 'U';
      }
    }

    // Connect WebSocket for live indicator
    this.apiService.getAccount().subscribe(data => {
      if (data?.id) {
        this.wsSub = this.wsService.connect(data.id).subscribe();
        this.wsConnected = true;
      }
    });
  }

  logout() {
    this.wsService.disconnect();
    this.authService.logout();
  }

  ngOnDestroy() {
    this.wsSub?.unsubscribe();
    this.wsService.disconnect();
  }
}
