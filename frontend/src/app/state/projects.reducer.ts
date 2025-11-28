import { createReducer, on } from '@ngrx/store';
import { Project } from '../models/project';
import { Task } from '../models/task';
import { ProjectsActions } from './projects.actions';

export interface ProjectsState {
  projects: Project[];
  tasksByProject: Record<number, Task[]>;
  error?: any;
}

export const initialProjectsState: ProjectsState = {
  projects: [],
  tasksByProject: {}
};

export const projectsReducer = createReducer(
  initialProjectsState,
  on(ProjectsActions.loadProjectsSuccess, (state, { projects }) => ({
    ...state,
    projects,
    error: null
  })),
  on(ProjectsActions.createProjectSuccess, (state, { project }) => ({
    ...state,
    projects: [...state.projects, project]
  })),
  on(ProjectsActions.loadTasksSuccess, (state, { projectId, tasks }) => ({
    ...state,
    tasksByProject: { ...state.tasksByProject, [projectId]: tasks }
  })),
  on(ProjectsActions.createTaskSuccess, (state, { task }) => {
    const existing = state.tasksByProject[task.projectId] ?? [];
    return {
      ...state,
      tasksByProject: { ...state.tasksByProject, [task.projectId]: [...existing, task] }
    };
  }),
  on(ProjectsActions.updateTaskStateSuccess, (state, { task }) => {
    const tasks = (state.tasksByProject[task.projectId] ?? []).map((t) => (t.id === task.id ? task : t));
    return {
      ...state,
      tasksByProject: { ...state.tasksByProject, [task.projectId]: tasks }
    };
  }),
  on(ProjectsActions.projectsFailure, (state, { error }) => ({ ...state, error }))
);
