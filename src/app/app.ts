import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  authForm: FormGroup;

  isLoginMode = true;
  showDashboard = false;
  showProfile = false;

  // ✅ STORE USERS
  users: any[] = [];

  constructor(private fb: FormBuilder){

    this.authForm = this.fb.group({
      username: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  get f() {
    return this.authForm?.controls || {};
  }

  toggleMode(){
    this.isLoginMode = !this.isLoginMode;
    this.authForm.reset();
  }

  onSubmit(){
    this.authForm.markAllAsTouched();

    if(this.authForm.invalid){
      return;
    }

    // ✅ REGISTER MODE → SAVE ONLY, DO NOT GO TO DASHBOARD
    if(!this.isLoginMode){
      this.users.push(this.authForm.value);
      this.authForm.reset();
      return; // ❗ STOP HERE
    }

    // ✅ LOGIN MODE → NOW GO TO DASHBOARD
    if(this.isLoginMode){
      this.showDashboard = true;
      this.showProfile = false;
    }
  }

  logout(){
    this.showDashboard = false;
    this.showProfile = false;
    this.authForm.reset();
  }

  goProfile(){
    this.showProfile = true;
    this.showDashboard = false;
  }

  backToDashboard(){
    this.showProfile = false;
    this.showDashboard = true;
  }
}