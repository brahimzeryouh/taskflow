import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
// ...


@Component({
  selector: 'app-task-form',
  imports: [RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm { }
