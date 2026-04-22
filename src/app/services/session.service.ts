import { Injectable } from '@angular/core';
import { Session } from '../models/session.model';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  saveSession(name: string, room: string, isModerator: boolean) {
    localStorage.setItem('name', name);
    localStorage.setItem('room', room);
    localStorage.setItem('isModerator', String(isModerator));
  }

  getSession(): Session {
    const name = localStorage.getItem('name');
    const room = localStorage.getItem('room');
    const isModerator = localStorage.getItem('isModerator');
    return { name, room, isModerator: isModerator === 'true' };
  }

  clearSession() {
    localStorage.removeItem('name');
    localStorage.removeItem('room');
    localStorage.removeItem('isModerator');
  }
}
