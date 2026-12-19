import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskCard } from '../../components/task-card/task-card';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskCard, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks = signal<Task[]>([
    { id: 1, title: 'Apprendre Angular', description: 'Composants w Signals', status: 'in-progress', priority: 'high', dueDate: '2026-12-30' },
    { id: 2, title: 'Creer TaskCard', status: 'todo', priority: 'medium', dueDate: '2026-12-28' },
    { id: 3, title: 'Installer projet', status: 'done', priority: 'low', dueDate: '2026-12-25' },
  ]);

  total = computed(() => this.tasks().length);
  doneCount = computed(() => this.tasks().filter(t => t.status === 'done').length);
  inProgressCount = computed(() => this.tasks().filter(t => t.status === 'in-progress').length);
  todoCount = computed(() => this.tasks().filter(t => t.status === 'todo').length);

  progress = computed(() => {
    if (this.total() === 0) return 0;
    return Math.round((this.doneCount() / this.total()) * 100);
  });

  onToggle(id: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id
          ? { ...task, status: task.status === 'done' ? 'todo' : 'done' }
          : task
      )
    );
  }

  onRemove(id: number) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}