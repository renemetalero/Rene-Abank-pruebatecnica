import { ActionReducerMap } from '@ngrx/store';
import { authReducer, AuthState } from './auth.reducer';
import { projectsReducer, ProjectsState } from './projects.reducer';

export interface AppState {
  auth: AuthState;
  projects: ProjectsState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  projects: projectsReducer
};
