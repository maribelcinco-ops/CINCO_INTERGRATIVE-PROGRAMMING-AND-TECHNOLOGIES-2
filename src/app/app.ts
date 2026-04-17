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

  users: any[] = [];

  constructor(private fb: FormBuilder){

    this.authForm = this.fb.group({
      username: [''], // dynamic validation
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  get f() {
    return this.authForm.controls;
  }

  toggleMode(){
    this.isLoginMode = !this.isLoginMode;

    const username = this.authForm.get('username');

    if(!this.isLoginMode){
      username?.setValidators([Validators.required]);
    } else {
      username?.clearValidators();
    }

    username?.updateValueAndValidity();

    this.authForm.reset();
  }

  onSubmit(){
    this.authForm.markAllAsTouched();

    // ✅ FORCE USERNAME TO SHOW ERROR IN REGISTER
    if(!this.isLoginMode){
      const username = this.authForm.get('username');
      username?.markAsTouched();
      username?.updateValueAndValidity();
    }

    if(this.authForm.invalid){
      return;
    }

    // REGISTER
    if(!this.isLoginMode){
      this.users.push(this.authForm.value);
      this.authForm.reset();
      return;
    }

    // LOGIN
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