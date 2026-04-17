import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  isLoggedIn: boolean = false;

  username: string = '';
  password: string = '';

  error: string = '';

  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.isLoggedIn = true;
      this.error = '';
    } else {
      this.error = 'Invalid username or password';
    }
  }

  // ✅ THIS IS WHAT WAS MISSING
  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.error = '';
  }
}