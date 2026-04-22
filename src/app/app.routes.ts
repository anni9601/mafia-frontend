import { Routes } from "@angular/router";
import { Day } from "./pages/day/day";
import { GameOver } from "./pages/game-over/game-over";
import { Home } from "./pages/home/home";
import { Lobby } from "./pages/lobby/lobby";
import { Night } from "./pages/night/night";

export const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "home", component: Home },
  { path: "lobby", component: Lobby },
  { path: "day", component: Day },
  { path: "night", component: Night },
  { path: "game-over", component: GameOver },
];
