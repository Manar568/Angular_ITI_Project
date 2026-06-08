import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm!: FormGroup;
  submittedData: any;

  constructor() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }


  login() {
    console.log(this.loginForm.value);
  }


  onSubmit() {
    if (this.loginForm.valid) {
      this.submittedData = this.loginForm.value;
      console.log(this.submittedData);
    } else {
      console.log('Form is invalid');
    }
  }

  onReset() {
    this.loginForm.reset();
    this.submittedData = null;
  }



}
