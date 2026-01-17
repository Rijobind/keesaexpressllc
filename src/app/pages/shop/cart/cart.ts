import { Component } from '@angular/core';
import { Footer } from "../../../shared-components/footer/footer";
import { Header } from "../../../shared-components/header/header";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  imports: [Footer, Header, CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(private router: Router) { }
  cartItems = [
    { name: 'Chair', color: 'Black', size: 'M', price: 89.99, qty: 1, image: 'img7.jpg' },
    { name: 'Shirt', color: 'White', size: 'L', price: 64.99, qty: 2, image: 'img5.jpg' },
    { name: 'T-shirt', color: 'Blue', size: 'S', price: 49.99, qty: 1, image: 'img6.jpg' }
  ];

  coupon = "";
  shipping = 4.99;
  tax = 27;
  discount = 0;

  get subtotal() {
    return this.cartItems.reduce((s, item) => s + item.price * item.qty, 0);
  }
  get total() {
    return this.subtotal + this.shipping + this.tax - this.discount;
  }

  increaseQty(i: number) { this.cartItems[i].qty++; }
  decreaseQty(i: number) { if (this.cartItems[i].qty > 1) this.cartItems[i].qty--; }
  removeItem(i: number) { this.cartItems.splice(i, 1); }
  clearCart() { this.cartItems = []; }

  applyCoupon() {
    if (this.coupon.toLowerCase() === "save10") this.discount = 10;
  }

  updateCart() {
    alert("Cart updated!");
  }

  ProceedToCheckout() {
    this.router.navigate(['/checkout']);
  }

  onProduct() {
    this.router.navigate(['/products'])
  }
}
