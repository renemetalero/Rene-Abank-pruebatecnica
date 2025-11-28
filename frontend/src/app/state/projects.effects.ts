import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { ApiService } from '../services/api.service';
import { ProjectsActions } from './projects.actions';

@Injectable()
export class ProjectsEffects {
  loadProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectsActions.loadProjects),
      mergeMap(() =>
        this.api.getProjects().pipe(
          map((projects) => ProjectsActions.loadProjectsSuccess({ projects })),
          catchError((error) => of(ProjectsActions.projectsFailure({ error })))
        )
      )
    )
  );

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectsActions.loadTasks),
      mergeMap(({ projectId }) =>
        this.api.getTasks(projectId).pipe(
          map((tasks) => ProjectsActions.loadTasksSuccess({ projectId, tasks })),
          catchError((error) => of(ProjectsActions.projectsFailure({ error })))
        )
      )
    )
  );

  createProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectsActions.createProject),
      mergeMap(({ nombre, descripcion }) =>
        this.api.createProject(nombre, descripcion).pipe(
          map((project) => ProjectsActions.createProjectSuccess({ project })),
          catchError((error) => of(ProjectsActions.projectsFailure({ error })))
        )
      )
    )
  );

  createTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectsActions.createTask),
      mergeMap(({ projectId, titulo, estado }) =>
        this.api.createTask(projectId, titulo, estado).pipe(
          map((task) => ProjectsActions.createTaskSuccess({ task })),
          catchError((error) => of(ProjectsActions.projectsFailure({ error })))
        )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectsActions.updateTaskState),
      mergeMap(({ id, estado }) =>
        this.api.updateTaskState(id, estado).pipe(
          map((task) => ProjectsActions.updateTaskStateSuccess({ task })),
          catchError((error) => of(ProjectsActions.projectsFailure({ error })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: ApiService) {}
}
