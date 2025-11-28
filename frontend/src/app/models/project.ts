import { Task } from './task';

export interface Project {
  id: number;
  nombre: string;
  descripcion?: string;
  tasks?: Task[];
}
