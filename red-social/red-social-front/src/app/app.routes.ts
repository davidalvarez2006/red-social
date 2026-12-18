import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((module) => module.LoginComponent),
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/register/register.component').then((module) => module.RegisterComponent),
  },
  {
    path: 'register',
    redirectTo: '/registro',
    pathMatch: 'full',
  },
  {
    path: 'feed',
    loadComponent: () =>
      import('./pages/feed/feed.component').then((module) => module.FeedComponent),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/profile/profile.component').then((module) => module.ProfileComponent),
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
