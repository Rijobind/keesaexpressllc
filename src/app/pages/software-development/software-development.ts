import { Component } from '@angular/core';
import { Header } from "../../shared-components/header/header";
import { Footer } from "../../shared-components/footer/footer";

@Component({
  selector: 'app-software-development',
  imports: [Header, Footer],
  templateUrl: './software-development.html',
  styleUrl: './software-development.css',
})
export class SoftwareDevelopment {

  ngOnInit(): void {
    setTimeout(() => {
      const loader = document.getElementById('page-loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
      }
    }, 1000); // show for 1 second
  }

}
