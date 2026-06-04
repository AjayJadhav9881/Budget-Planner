import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm:any;
  registerForm:any;

  activeForm : 'login' | 'register' = 'login';      // it looklike a toggle if login else register

  constructor(private fb:FormBuilder,
      private router:Router,
      private snackBar:MatSnackBar     // snackbar is error message or an error popup
  ) {}

  ngOnInit()
  {
    this.loginForm = this.fb.group({
      email : ['',[Validators.required,Validators.email]],
      password : ['',[Validators.required]]
    });

    this.registerForm = this.fb.group({
      userName : ['',[Validators.required]],
      email : ['',[Validators.required,Validators.email]],
      password : ['',[Validators.required]]

    });

  }

  toggleForm(form: 'login' | 'register')
  {
    this.activeForm = form;
  }

  onLoginSubmit()
  {
      if(this.loginForm.valid)       
      {
          console.log("Login info==>",this.loginForm.value);
          this.router.navigate(['/budget-planner/dashboard']);
      }
      else
      {
         this.snackBar.open('Invalid email or password','Close', { duration:3000});   
      }
  }

  onRegisterSubmit()
  {
      if(this.registerForm.valid)
      {
          console.log("Register Info==>",this.registerForm.value);
          setTimeout( () => {
            window.location.reload();
          }, 2000);
          this.router.navigate(['/budget-planner/login']);
      }
      else
      {
         this.snackBar.open('Please fill all fields correctly','Close', { duration: 3000});
      }
  }


}
