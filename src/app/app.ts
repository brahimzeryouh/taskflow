import { Component } from '@angular/core';
import { TaskCard } from './components/task-card/task-card';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskCard],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  tasks: Task[] = [
    { id: 1, title: 'Apprendre Angular', description: 'Composants w Signals', status: 'in-progress', priority: 'high' },
    { id: 2, title: 'Creer TaskCard', status: 'todo', priority: 'medium' },
    { id: 3, title: 'Installer projet', status: 'done', priority: 'low' },
  ];

  onToggle(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = task.status === 'done' ? 'todo' : 'done';
    }
  }

  onRemove(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}