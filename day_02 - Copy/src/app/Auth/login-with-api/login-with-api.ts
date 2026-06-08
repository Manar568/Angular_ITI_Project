import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-with-api',
  imports: [ReactiveFormsModule],
  templateUrl: './login-with-api.html',
  styleUrl: './login-with-api.css',
})
export class LoginWithApi {
   private authService = inject(AuthService);
  private router = inject(Router);
  errorMsg: string = '';
  
   loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  onSubmit() {

    if (this.loginForm.valid) {
      this.authService.login(
        this.email?.value!,
        this.password?.value!
      ).subscribe({
        next: (res) => {
          this.authService.setToken(res.access_token); 
          this.router.navigate(['/api-products']);           
        },
        error: () => {
          this.errorMsg = 'Invalid email or password!';
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }





}
