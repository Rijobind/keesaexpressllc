import { Component } from '@angular/core';
import { Footer } from "../../../shared-components/footer/footer";
import { Header } from "../../../shared-components/header/header";

@Component({
  selector: 'app-cookie-policy',
  imports: [Footer, Header],
  templateUrl: './cookie-policy.html',
  styleUrl: './cookie-policy.css',
})
export class CookiePolicy {

}
