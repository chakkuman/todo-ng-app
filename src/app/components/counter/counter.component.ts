import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterComponent {
  counter: number = 0;
  
  increment() {
    this.counter += 1;
  }
  
  decrement() {
    this.counter -= 1;
  }

  reset() {
    this.counter = 0;
  }
}
