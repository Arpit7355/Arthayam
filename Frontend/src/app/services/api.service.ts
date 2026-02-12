import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api/dashboard';

  constructor(private http: HttpClient) { }

  getAccount(): Observable<any> {
    return this.http.get(`${this.baseUrl}/account`);
  }

  getTransactions(): Observable<any> {
    return this.http.get(`${this.baseUrl}/transactions`);
  }

  getCards(): Observable<any> {
    return this.http.get(`${this.baseUrl}/cards`);
  }

  createTransaction(payload: { summary: string; amount: number; type: string }): Observable<any> {
    return this.http.post('http://localhost:8080/api/transactions/transfer', payload);
  }

  addCard(payload: { cardType: string; cardNetwork: string; cardName: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/cards`, payload);
  }

  payWithCard(payload: { cardId: number; amount: number; cvv: string; description: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/cards/pay`, payload, { responseType: 'text' });
  }
}
