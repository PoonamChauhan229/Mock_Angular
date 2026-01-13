import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Book {
  title: string;
  author_name?: string[];
}

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  searchTerm = '';
  selectedBook?: Book;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any>('https://openlibrary.org/subjects/world.json')
      .subscribe(res => {
        this.books = res.works || [];
        this.filteredBooks = [...this.books];
      });
  }

  filterBooks(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredBooks = this.books.filter(book =>
      book.title.toLowerCase().includes(term) ||
      (book.author_name?.some(a => a.toLowerCase().includes(term)) ?? false)
    );
  }

  selectBook(book: Book): void {
    this.selectedBook = book;
    this.filteredBooks = [
      book,
      ...this.filteredBooks.filter(b => b !== book)
    ];
  }

  trackByBook(index: number, book: Book) {
    return book.title; // or book.key if available
  }
}
