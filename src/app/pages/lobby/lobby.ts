import { Component, OnDestroy, OnInit } from '@angular/core';
import { Player } from '../../models/player.model';
import { Session } from '../../models/session.model';
import { RoomService } from '../../services/room.service';
import { SessionService } from '../../services/session.service';
import { WebsocketService } from '../../services/websocket.service';

@Component({
  selector: 'app-lobby',
  imports: [],
  templateUrl: './lobby.html',
  styleUrl: './lobby.scss',
})
export class Lobby implements OnInit, OnDestroy {
  session: Session | null = null;
  players: Player[] = [];

  constructor(
    private sessionService: SessionService,
    private roomService: RoomService,
    private webSocketService: WebsocketService,
  ) {}

  ngOnInit() {
    this.session = this.sessionService.getSession();

    if (this.session?.room) {
      // Fetch current player list immediately
      this.roomService.getPlayers(this.session.room).subscribe((players) => {
        this.players = players;
      });
      // Subscribe to player updates BEFORE connecting
      this.webSocketService.connect(() => {
        this.webSocketService.subscribe(`/topic/room/${this.session!.room}/players`, (players) => {
          this.players = players;
        });
      });
    }
  }

  ngOnDestroy() {
    this.webSocketService.disconnect();
  }
}
