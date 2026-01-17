import { Component } from '@angular/core';
import { Footer } from "../../../shared-components/footer/footer";
import { Header } from "../../../shared-components/header/header";

@Component({
  selector: 'app-privacy-policy',
  imports: [Footer, Header],
  templateUrl: './privacy-policy.html',
  styleUrl: './privacy-policy.css',
})
export class PrivacyPolicy {

}
