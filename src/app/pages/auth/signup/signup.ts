import { Component } from '@angular/core';
import { Header } from "../../../shared-components/header/header";
import { Footer } from "../../../shared-components/footer/footer";
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [Header, Footer],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  constructor(private router: Router) { }

  onSignIn() {
    this.router.navigate(['/signin'])
  }

}
