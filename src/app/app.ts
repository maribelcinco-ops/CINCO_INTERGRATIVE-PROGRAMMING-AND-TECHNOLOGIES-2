import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  authForm: FormGroup;

  isLoginMode = true;
  showDashboard = false;
  showProfile = false;

  users: any[] = [];

  searchText = '';
  editIndex = -1;

  constructor(private fb: FormBuilder) {
    this.authForm = this.fb.group({
      username: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() {
    return this.authForm.controls;
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;

    const username = this.authForm.get('username');

    if (!this.isLoginMode) {
      username?.setValidators([Validators.required]);
    } else {
      username?.clearValidators();
    }

    username?.updateValueAndValidity();
    this.authForm.reset();
    this.editIndex = -1;
  }

  onSubmit() {
    this.authForm.markAllAsTouched();

    if (!this.isLoginMode) {
      const username = this.authForm.get('username');
      username?.setValidators([Validators.required]);
      username?.updateValueAndValidity();
    }

    if (this.authForm.invalid) return;

    if (this.editIndex !== -1) {
      this.users[this.editIndex] = this.authForm.value;
      this.editIndex = -1;
      this.authForm.reset();
      return;
    }

    if (!this.isLoginMode) {
      this.users.push(this.authForm.value);
      this.authForm.reset();
      return;
    }

    this.showDashboard = true;
    this.showProfile = false;
  }

  editUser(i: number) {
    this.authForm.patchValue(this.users[i]);
    this.editIndex = i;
  }

  deleteUser(i: number) {
    this.users.splice(i, 1);
  }

  filteredUsers() {
    return this.users.filter(u =>
      u.username?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  logout() {
    this.showDashboard = false;
    this.showProfile = false;
    this.authForm.reset();
  }

  goProfile() {
    this.showProfile = true;
    this.showDashboard = false;
  }

  backToDashboard() {
    this.showProfile = false;
    this.showDashboard = true;
  }
}