import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {
  loginForm:FormGroup
  constructor(
    private fB:FormBuilder,
    private router:Router
  ){
    this.loginForm = this.fB.group({
      userName:'',
      password:''
    })
  }
  logIntoTheApp(){
    this.router.navigate(['app'])
  }
}
