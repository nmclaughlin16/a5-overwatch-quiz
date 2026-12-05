import { Component, inject, signal } from '@angular/core';
import { Hero } from '../../services/hero';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home {
  private heroService = inject(Hero);
  heroes = signal<any[]>([]);

  constructor() { 
    this.heroService.getHeroes().subscribe((data) => {
      console.log(data);
      this.heroes.set(data);
    });
  }
}
