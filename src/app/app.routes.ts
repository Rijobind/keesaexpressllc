import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/home/home').then(a => a.Home) },
    { path: 'software-development', loadComponent: () => import('./pages/software-development/software-development').then(a => a.SoftwareDevelopment) },
    { path: 'cart', loadComponent: () => import('./pages/shop/cart/cart').then(a => a.Cart) },
    { path: 'shop', loadComponent: () => import('./pages/shop/shop/shop').then(a => a.Shop) },
    { path: 'signin', loadComponent: () => import('./pages/auth/signin/signin').then(a => a.Signin) },
    { path: 'signup', loadComponent: () => import('./pages/auth/signup/signup').then(a => a.Signup) },
    { path: 'contact-us', loadComponent: () => import('./pages/contact-us/contact-us').then(a => a.ContactUs) },
    { path: 'forgot-password', loadComponent: () => import('./pages/auth/forgot-password/forgot-password').then(a => a.ForgotPassword) },
    { path: 'acceptable-use', loadComponent: () => import('./pages/legal/acceptable-use/acceptable-use').then(a => a.AcceptableUse) },
    { path: 'cookie-policy', loadComponent: () => import('./pages/legal/cookie-policy/cookie-policy').then(a => a.CookiePolicy) },
    { path: 'cancelling-billing', loadComponent: () => import('./pages/legal/cancelling-billing/cancelling-billing').then(a => a.CancellingBilling) },
    { path: 'privacy-policy', loadComponent: () => import('./pages//legal/privacy-policy/privacy-policy').then(a => a.PrivacyPolicy) },
    { path: 'returns-policy', loadComponent: () => import('./pages/legal/returns-policy/returns-policy').then(a => a.ReturnsPolicy) },
    { path: 'terms-of-service', loadComponent: () => import('./pages/legal/terms-of-service/terms-of-service').then(a => a.TermsOfService) },
];
