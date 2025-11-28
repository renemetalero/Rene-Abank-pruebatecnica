import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Project } from '../models/project';
import { Task } from '../models/task';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/auth/login`, { email, password });
  }

  register(email: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.baseUrl}/auth/register`, { email, password });
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.baseUrl}/projects`);
  }

  createProject(nombre: string, descripcion?: string): Observable<Project> {
    return this.http.post<Project>(`${this.baseUrl}/projects`, { nombre, descripcion });
  }

  getTasks(projectId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/projects/${projectId}/tasks`);
  }

  createTask(projectId: number, titulo: string, estado: string): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/projects/${projectId}/tasks`, { titulo, estado });
  }

  updateTaskState(id: number, estado: string): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/tasks/${id}/state`, { estado });
  }
}
