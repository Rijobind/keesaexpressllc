import { Component } from '@angular/core';
import { Footer } from "../../shared-components/footer/footer";
import { Header } from "../../shared-components/header/header";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [Footer, Header, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  currentIndex = 0;

  ngOnInit(): void {
    setTimeout(() => this.initSlider());
  }

  products = [{ name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img2.jpeg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img3.jpg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img2.jpeg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img3.jpg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }];

  initSlider() {
    const slider = document.getElementById("slider-images") as HTMLElement;
    const images = slider.querySelectorAll(".slider-img");
    const total = images.length;

    // Auto slide
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % total;
      slider.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    }, 3000);

    // Buttons
    document.getElementById("nextBtn")?.addEventListener("click", () => {
      this.currentIndex = (this.currentIndex + 1) % total;
      slider.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    });

    document.getElementById("prevBtn")?.addEventListener("click", () => {
      this.currentIndex = (this.currentIndex - 1 + total) % total;
      slider.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    });
  }
}
