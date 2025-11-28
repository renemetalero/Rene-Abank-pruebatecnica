import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AuthActions } from '../state/auth.actions';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Registro</h2>
      <form (ngSubmit)="submit()">
        <label>Email</label>
        <input [(ngModel)]="email" name="email" required type="email" />
        <label>Contraseña</label>
        <input [(ngModel)]="password" name="password" required type="password" />
        <button type="submit">Crear cuenta</button>
      </form>
    </div>
  `
})
export class RegisterComponent {
  email = '';
  password = '';

  constructor(private store: Store) {}

  submit() {
    this.store.dispatch(AuthActions.register({ email: this.email, password: this.password }));
  }
}
