import { Component, input, output } from '@angular/core';
import { Todo } from '../../model/todo.type';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { HighlightCompletedTodoDirective } from '../../directives/highlight-completed-todo.directive';

@Component({
  selector: 'app-todo-item',
  imports: [UpperCasePipe, HighlightCompletedTodoDirective, TitleCasePipe],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {
  task = input.required<Todo>();
  taskChanged = output<Todo>();

  todoclicked() {
    console.log('Todo clicked:', this.task().id);
    this.taskChanged.emit(this.task());
  }
}
