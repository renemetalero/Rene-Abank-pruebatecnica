import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';

export interface AuthState {
  token: string | null;
  error?: any;
}

const tokenFromStorage = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;

export const initialAuthState: AuthState = {
  token: tokenFromStorage
};

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.loginSuccess, AuthActions.registerSuccess, (state, { token }) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('token', token);
    }
    return { ...state, token, error: null };
  }),
  on(AuthActions.authFailure, (state, { error }) => ({ ...state, error })),
  on(AuthActions.logout, (state) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('token');
    }
    return { ...state, token: null };
  })
);
