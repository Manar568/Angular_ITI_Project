import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm!:FormGroup;
  submittedData:any;

  constructor(){
    this.registerForm = new FormGroup({
      fullName: new FormControl('',[Validators.required,Validators.minLength(5)]),
      phoneNumber: new FormControl('',[Validators.required]),
      email: new FormControl('',[Validators.required,Validators.email]),
      password: new FormControl('',[Validators.required,Validators.minLength(6)]),
      confirmPassword: new FormControl('',[Validators.required,Validators.minLength(6),this.matchPassword]),
    },{ validators: this.matchPassword });
  }

   get fullName(){
    return this.registerForm.get('fullName');
   }
   get phoneNumber(){
    return this.registerForm.get('phoneNumber');
   }
    get email(){
    return this.registerForm.get('email');
   }
   get password(){
    return this.registerForm.get('password');
   }
    get confirmPassword(){
    return this.registerForm.get('confirmPassword');
   }

   register(){
    console.log(this.registerForm.value);
   }


   onSubmit(){
    if(this.registerForm.valid){
      this.submittedData = this.registerForm.value;
      console.log(this.submittedData);
    }else{
      console.log('Form is invalid');
    }
  }

  onReset(){
    this.registerForm.reset();
    this.submittedData = null;
  }

  matchPassword(control: AbstractControl): ValidationErrors | null {
const password = control.get('password')?.value;
const confirmPassword = control.get('confirmPassword')?.value;

if (password !== confirmPassword) {
  return { passwordMismatch: true };
}
return null;

    
   }






}
