import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RoomService } from '../../services/room.service';
import { SessionService } from '../../services/session.service';
import { WebsocketService } from '../../services/websocket.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  moderatorName: string = '';
  playerName: string = '';
  roomCode: string = '';

  constructor(
    private roomService: RoomService,
    private router: Router,
    private sessionService: SessionService,
    private webSocketService: WebsocketService,
  ) {}

  createRoom() {
    this.roomService.createRoom(this.moderatorName).subscribe((response) => {
      this.sessionService.saveSession(this.moderatorName, response.code, true);
      this.router.navigate(['/lobby']);
    });
  }

  joinRoom() {
    this.sessionService.saveSession(this.playerName, this.roomCode, false);
    this.webSocketService.connect(() => {
      this.webSocketService.send(`/app/room/${this.roomCode}/join`, this.playerName);
      this.router.navigate(['/lobby']);
    });
  }
}
