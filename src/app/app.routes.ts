import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'generos', loadComponent: () => import('./pages/genres/genres').then(m => m.GenresComponent) },
  { path: 'listas/nueva', loadComponent: () => import('./pages/playlists/create/create').then(m => m.CreatePlaylistComponent) },
  { path: 'listas', loadComponent: () => import('./pages/playlists/list-playlists/list-playlists').then(m => m.ListPlaylistsComponent) },
  { path: 'listas/:name', loadComponent: () => import('./pages/playlists/detail-playlist/detail-playlist').then(m => m.DetailPlaylistComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }
];
