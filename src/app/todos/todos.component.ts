import { Component, inject, NgModule, OnInit, output, signal, Signal } from '@angular/core';
import { Todo } from '../model/todo.type';
import { TodosService } from '../services/todos.service';
import { catchError } from 'rxjs';
import { HighlightCompletedTodoDirective } from '../directives/highlight-completed-todo.directive';
import { TodoItemComponent } from '../components/todo-item/todo-item.component';
import { FilterTodosPipe } from '../pipes/filter-todos.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [HighlightCompletedTodoDirective, TodoItemComponent, FilterTodosPipe, FormsModule],
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css']
})
export class TodosComponent implements OnInit {
  todoService = inject(TodosService);
  todoTasks = signal<Array<Todo>>([]);
  todoOut = output<Todo>();
  searchTerm = signal<string>('');
  newTaskTitle = signal<string>('');

  ngOnInit() : void {
    this.todoService.getTodosFromApi()
    .pipe (catchError((error) => {
        console.error('Error fetching todos:', error);
        throw error;
      }))
    .subscribe((todos) => {
      this.todoTasks.set(todos); 
    })
  }

  updateTask(updatedTodo: Todo): void {
    console.log('Updating task in TodosComponent:', updatedTodo.id);
    const currentTodos = this.todoTasks();
    const index = currentTodos.findIndex(todo => todo.id === updatedTodo.id);
    if (index !== -1) {
      const updatedTodos = [...currentTodos];
      updatedTodos[index] = { ...updatedTodo, completed: !updatedTodo.completed };
      this.todoTasks.set(updatedTodos);
    }
  }

  addTask(): void {
    const title = this.newTaskTitle().trim();
    if (title) {
      const currentTodos = this.todoTasks();
      const tId = currentTodos.length > 0 ? Math.max(...currentTodos.map(t => t.id)) + 1 : 1
      const newTodo: Todo = {
        id: tId,
        title: title,
        completed: false,
        userId: tId
      };
      const updatedTodos = [...currentTodos, newTodo];
      this.todoTasks.set(updatedTodos);

      this.newTaskTitle.set('');
    }
  }
}
