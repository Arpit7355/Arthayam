import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ContactComponent } from './components/contact/contact.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AccountViewComponent } from './components/dashboard/account-card/account-view.component';
import { TransactionsViewComponent } from './components/dashboard/balance-card/transactions-view.component';
import { CardsViewComponent } from './components/dashboard/cards-card/cards-view.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'contact', component: ContactComponent },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'account', pathMatch: 'full' },
            { path: 'account', component: AccountViewComponent },
            { path: 'transactions', component: TransactionsViewComponent },
            { path: 'cards', component: CardsViewComponent }
        ]
    },
    { path: '**', redirectTo: '' }
];
