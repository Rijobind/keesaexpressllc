import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  sticky_header = false;
  isMobileMenuOpen = false;
  mobileDropdown: string | null = null;

  constructor(private router: Router) { }

  ngOnInit(): void {
    setTimeout(() => {
      const loader = document.getElementById('page-loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
      }
    }, 1000); // show for 1 second
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleMobileDropdown(menu: string) {
    this.mobileDropdown = this.mobileDropdown === menu ? null : menu;
  }

  @HostListener('window:scroll')
  onScroll() {
    this.sticky_header = window.scrollY > 50;
  }

  onhome() {
    this.router.navigate([''])
  }

  onContact() {
    this.router.navigate(['contact-us'])
  }

  onSignIn() {
    this.router.navigate(['signin'])
  }

  onSignUp() {
    this.router.navigate(['signup'])
  }

  onForgotPassword() {
    this.router.navigate(['forgot-password'])
  }

  onAcceptableUse() {
    this.router.navigate(['acceptable-use'])
  }

  onCookiePolicy() {
    this.router.navigate(['cookie-policy'])
  }

  onCancellationsAndBilling() {
    this.router.navigate(['cancelling-billing'])

  }

  onPrivacyPolicy() {
    this.router.navigate(['privacy-policy'])
  }

  onReturnsPolicy() {
    this.router.navigate(['returns-policy'])
  }

  onTermsOfService() {
    this.router.navigate(['terms-of-service'])
  }

  onSoftwareDevelopemnt() {
    this.router.navigate(['software-development'])
  }

  onCart() {
    this.router.navigate(['cart'])
  }
  onShop() {
    this.router.navigate(['shop'])
  }
}
