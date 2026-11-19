import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [DatePipe],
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

  get isLate(): boolean {
    if (!this.task().dueDate || this.task().status === 'done') return false;
    return new Date(this.task().dueDate!) < new Date();
  }
}