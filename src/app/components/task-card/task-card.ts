import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss'
})
export class TaskCard {
  task = input.required<Task>();

  toggle = output<number>();
  remove = output<number>();

  onToggle() {
    this.toggle.emit(this.task().id);
  }

  onRemove() {
    this.remove.emit(this.task().id);
  }
}