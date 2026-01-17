import { Component } from '@angular/core';
import { Header } from "../../../shared-components/header/header";
import { Footer } from "../../../shared-components/footer/footer";
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  imports: [Header, Footer],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {

  constructor(private router: Router) { }

  onSignUp() {
    this.router.navigate(['/signup'])
  }

}
