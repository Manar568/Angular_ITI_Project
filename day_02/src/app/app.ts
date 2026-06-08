import { Component, signal } from '@angular/core';
import { producerUpdatesAllowed } from '@angular/core/primitives/signals';
import { RouterOutlet } from '@angular/router';
import { Product } from './Products/product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('day_02');
}
