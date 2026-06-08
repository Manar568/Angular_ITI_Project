import { Component, inject, signal } from '@angular/core';
import { producerUpdatesAllowed } from '@angular/core/primitives/signals';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Product } from './Products/product/product';
import { Profile } from './profile/profile';
import { AuthService } from './Auth/auth-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Product,Profile,RouterLinkActive,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('day_02');

 public authService = inject(AuthService) ;
}
