import { createActionGroup, props } from '@ngrx/store';
import { Project } from '../models/project';
import { Task } from '../models/task';

export const ProjectsActions = createActionGroup({
  source: 'Projects',
  events: {
    loadProjects: () => ({}),
    loadProjectsSuccess: props<{ projects: Project[] }>(),
    loadTasks: props<{ projectId: number }>(),
    loadTasksSuccess: props<{ projectId: number; tasks: Task[] }>(),
    createProject: props<{ nombre: string; descripcion?: string }>(),
    createProjectSuccess: props<{ project: Project }>(),
    createTask: props<{ projectId: number; titulo: string; estado: string }>(),
    createTaskSuccess: props<{ task: Task }>(),
    updateTaskState: props<{ id: number; estado: string }>(),
    updateTaskStateSuccess: props<{ task: Task }>(),
    projectsFailure: props<{ error: any }>()
  }
});
