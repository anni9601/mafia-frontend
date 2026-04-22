import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  private client: Client;

  constructor() {
    this.client = new Client({
      brokerURL: 'ws://localhost:8080/ws',
    });
  }

  connect(onConnected?: () => void) {
    this.client.onConnect = () => {
      if (onConnected) {
        onConnected();
      }
    };
    this.client.activate();
  }

  disconnect() {
    this.client.deactivate();
  }

  subscribe(topic: string, callback: (message: any) => void) {
    this.client.subscribe(topic, (message) => {
      callback(JSON.parse(message.body));
    });
  }

  send(destination: string, body: any) {
    this.client.publish({
      destination: destination,
      body: JSON.stringify(body),
    });
  }
}
