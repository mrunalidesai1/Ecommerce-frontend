import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'

})

export class Login {

  loginData = {

    email: '',
    password: ''

  };

  constructor(

    private auth: AuthService,
    private router: Router

  ) {}

  login() {

    console.log('LOGIN CLICKED');

    console.log(this.loginData);

    this.auth.login(this.loginData)

    .subscribe({

      next: (res: any) => {

        console.log('SUCCESS:', res);

        // Save JWT Token
        this.auth.saveToken(res.token);

        alert('Login Successful');

        // Navigate to Home Page
        this.router.navigate(['/home']);

      },

      error: (err: any) => {

        console.log('ERROR:', err);

        alert('Invalid Credentials');

      }

    });

  }

}