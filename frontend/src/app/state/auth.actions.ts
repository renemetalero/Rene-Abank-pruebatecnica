import { createActionGroup, props } from '@ngrx/store';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    login: props<{ email: string; password: string }>(),
    register: props<{ email: string; password: string }>(),
    loginSuccess: props<{ token: string }>(),
    registerSuccess: props<{ token: string }>(),
    authFailure: props<{ error: any }>(),
    logout: () => ({})
  }
});
