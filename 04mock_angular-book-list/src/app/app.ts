import { Component, signal } from '@angular/core';
import { BookListComponent } from './book-list/book-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
 imports: [CommonModule, BookListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-book-list');
}
