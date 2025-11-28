import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Project } from '../models/project';
import { ProjectsActions } from '../state/projects.actions';
import { selectProjects } from '../state/projects.selectors';

@Component({
  standalone: true,
  selector: 'app-projects',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="card">
      <h2>Mis proyectos</h2>
      <div *ngFor="let project of projects$ | async" class="card">
        <h3>{{ project.nombre }}</h3>
        <p>{{ project.descripcion }}</p>
        <a [routerLink]="['/projects', project.id]">Ver tareas</a>
      </div>

      <form (ngSubmit)="create()">
        <h3>Nuevo proyecto</h3>
        <label>Nombre</label>
        <input [(ngModel)]="nombre" name="nombre" required />
        <label>Descripción</label>
        <textarea [(ngModel)]="descripcion" name="descripcion"></textarea>
        <button type="submit">Crear</button>
      </form>
    </div>
  `
})
export class ProjectsComponent implements OnInit {
  projects$: Observable<Project[]> = this.store.select(selectProjects);
  nombre = '';
  descripcion = '';

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(ProjectsActions.loadProjects());
  }

  create() {
    this.store.dispatch(ProjectsActions.createProject({ nombre: this.nombre, descripcion: this.descripcion }));
    this.nombre = '';
    this.descripcion = '';
  }
}
