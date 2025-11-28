import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated } from './state/auth.selectors';
import { AuthActions } from './state/auth.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="app-shell">
      <header>
        <h1>Gestión de Proyectos Abank</h1>
        <nav>
          <a routerLink="/login">Login</a>
          <a routerLink="/register">Registro</a>
          <a *ngIf="isAuthenticated | async" routerLink="/projects">Proyectos</a>
          <button *ngIf="isAuthenticated | async" (click)="logout()">Salir</button>
        </nav>
      </header>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  isAuthenticated = this.store.select(selectIsAuthenticated);

  constructor(private store: Store) {}

  logout() {
    this.store.dispatch(AuthActions.logout());
  }
}
