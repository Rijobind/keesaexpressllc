import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('keesa-express-llc');

  loading = true;

  ngOnInit() {
    setTimeout(() => {
      const loader = document.getElementById('page-loader');
      if (loader) {
        loader.style.opacity = '0';

        setTimeout(() => {
          loader.style.display = 'none';
        }, 700); // fade-out duration
      }
    }, 1000); // show loader for 1 second
  }

}
