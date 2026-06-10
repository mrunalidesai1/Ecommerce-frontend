import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector:'app-register',

  standalone:true,

  imports:[
    RouterLink,
    FormsModule
  ],

  templateUrl:'./register.html',

  styleUrl:'./register.css'
})

export class Register {

  user={
    fullName:'',
    email:'',
    password:'',
    role:'CUSTOMER'
  };

  constructor(
    private auth:AuthService,
    private router:Router
  ){}

  register(){

    console.log("REGISTER BUTTON CLICKED");

    console.log("Sending Data:", this.user);

    this.auth.register(this.user)
    .subscribe({

      next:(res:any)=>{

        console.log("SUCCESS RESPONSE:", res);

        alert("Registration Successful");

        this.router.navigate(['/login']);

      },

      error:(err:any)=>{

        console.log("ERROR RESPONSE:", err);

        alert("Registration Failed");

      }

    });

  }

}