import { Component, DoCheck } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector:'app-navbar',
  standalone:true,
  imports:[
    CommonModule,
    RouterLink
  ],
  templateUrl:'./navbar.html',
  styleUrl:'./navbar.css'
})
export class Navbar implements DoCheck {

  isLoggedIn = false;

  constructor(
    private authService:AuthService,
    private router:Router
  ){}

  ngDoCheck(){

    this.isLoggedIn =
    this.authService.isLoggedIn();

  }

  logout(){

    this.authService.logout();

    this.router.navigate(['/login']);

  }

}