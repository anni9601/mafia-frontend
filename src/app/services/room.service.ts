import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Player } from '../models/player.model';

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  private apiUrl = 'http://localhost:8080/api/rooms';

  constructor(private http: HttpClient) {}

  createRoom(moderatorName: string) {
    return this.http.post<{ code: string }>(this.apiUrl, moderatorName);
  }

  // receives player name, returns list of players
  joinRoom(playerName: string, roomCode: string) {
    return this.http.post<Player[]>(`${this.apiUrl}/${roomCode}/join`, playerName);
  }

  // Get list of players of a room
  getPlayers(roomCode: string) {
    return this.http.get<Player[]>(`${this.apiUrl}/${roomCode}/players`);
  }
}
