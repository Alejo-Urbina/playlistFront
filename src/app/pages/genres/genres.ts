import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../services/spotify.service'; // <-- .service
@Component({
  standalone: true,
  selector: 'app-genres',
  imports: [CommonModule],
  template: `
  <h2>Géneros disponibles</h2>
  <button (click)="load()" [disabled]="loading">Cargar</button>
  <ul>
    <li *ngFor="let g of generos">{{ g }}</li>
  </ul>
  `,
})
export class GenresComponent {
  generos: string[] = [];
  loading = false;

  constructor(private spotify: SpotifyService) {}
  load() {
    this.loading = true;
    this.spotify.getGenres().subscribe({
      next: gs => { this.generos = gs; this.loading = false; },
      error: _ => this.loading = false
    });
  }
}
