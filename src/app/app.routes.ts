import { Routes } from '@angular/router';
import { HomePageComponent } from './Components/home-page/home-page.component';

export const routes: Routes = [

    {
        path: '',
        component:HomePageComponent
    },
    {
        path: 'home',
        component:HomePageComponent 
    },
    {
        path: 'login',
        loadComponent: () => import('./Components/login-page/login-page.component').then(m => m.LoginPageComponent)
    },
    {
        path: 'register',
        loadComponent: () => import('./Components/register-page/register-page.component').then(m => m.RegisterPageComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./Components/about-page/about-page.component').then(m => m.AboutPageComponent)
    
    }
];
