import { Injectable, OnDestroy } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import { Subject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class WebsocketService implements OnDestroy {
    private client: Client | null = null;
    private transactionSubject = new Subject<any>();

    connect(accountId: number): Observable<any> {
        this.disconnect();

        this.client = new Client({
            brokerURL: 'ws://localhost:8080/ws/websocket',
            reconnectDelay: 5000,
            debug: (str) => console.log('[WS]', str),
        });

        this.client.onConnect = () => {
            console.log('[WS] Connected');
            this.client?.subscribe(`/topic/transactions/${accountId}`, (message: IMessage) => {
                const transaction = JSON.parse(message.body);
                this.transactionSubject.next(transaction);
            });
        };

        this.client.onStompError = (frame) => {
            console.error('[WS] STOMP error', frame);
        };

        this.client.activate();

        return this.transactionSubject.asObservable();
    }

    disconnect(): void {
        if (this.client?.active) {
            this.client.deactivate();
            this.client = null;
        }
    }

    ngOnDestroy(): void {
        this.disconnect();
    }
}
