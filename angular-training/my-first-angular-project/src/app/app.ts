import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('This is my first Angular project!');
  firstName: String = 'John';
  lastName: String = 'Doe';
}
