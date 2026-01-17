import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from "../../../shared-components/header/header";
import { Footer } from "../../../shared-components/footer/footer";

@Component({
  selector: 'app-shop',
  imports: [CommonModule, FormsModule, Header, Footer],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {
  products = [{ name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img2.jpeg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img3.jpg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img2.jpeg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Gaming Keyboard RGB", price: 1499, status: "New", image: "img3.jpg", shortDesc: "Custom mechanical keys with 12 light presets for gamers." }, { name: "Smart Wireless Headphones", price: 2599, status: "Trending", image: "img1.jpg", shortDesc: "High-fidelity sound with noise cancellation and 22hr backup." }];

}
