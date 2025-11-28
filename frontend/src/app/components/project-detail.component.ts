import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from '../models/task';
import { ProjectsActions } from '../state/projects.actions';
import { selectTasksByProject } from '../state/projects.selectors';

@Component({
  standalone: true,
  selector: 'app-project-detail',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Tareas</h2>
      <div *ngFor="let task of tasks$ | async" class="card">
        <p><strong>{{ task.titulo }}</strong> - {{ task.estado }}</p>
        <select [(ngModel)]="task.estado" (change)="update(task.id, task.estado)">
          <option value="pendiente">Pendiente</option>
          <option value="en progreso">En progreso</option>
          <option value="finalizada">Finalizada</option>
        </select>
      </div>

      <form (ngSubmit)="create()">
        <h3>Nueva tarea</h3>
        <label>Título</label>
        <input [(ngModel)]="titulo" name="titulo" required />
        <label>Estado</label>
        <select [(ngModel)]="estado" name="estado">
          <option value="pendiente">Pendiente</option>
          <option value="en progreso">En progreso</option>
          <option value="finalizada">Finalizada</option>
        </select>
        <button type="submit">Crear tarea</button>
      </form>
    </div>
  `
})
export class ProjectDetailComponent implements OnInit {
  projectId!: number;
  tasks$!: Observable<Task[]>;
  titulo = '';
  estado = 'pendiente';

  constructor(private route: ActivatedRoute, private store: Store) {}

  ngOnInit(): void {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    this.tasks$ = this.store.select(selectTasksByProject(this.projectId));
    this.store.dispatch(ProjectsActions.loadTasks({ projectId: this.projectId }));
  }

  create() {
    this.store.dispatch(ProjectsActions.createTask({ projectId: this.projectId, titulo: this.titulo, estado: this.estado }));
    this.titulo = '';
    this.estado = 'pendiente';
  }

  update(id: number, estado: string) {
    this.store.dispatch(ProjectsActions.updateTaskState({ id, estado }));
  }
}
