import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Hero, HeroDetail } from '../../services/hero';
import { QuizService } from '../../services/quiz'

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home {
  private heroService = inject(Hero);
  private quizService = inject(QuizService);
  private router = inject(Router);

  private heroes: HeroDetail[] = [];
  loading = signal(true);
  error = signal(false);

  constructor() { 
    this.heroService.loadAllDetails().subscribe({
      next: (h) => {
        this.heroes = h;
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
 start() {
    this.quizService.start(this.heroes);
    this.router.navigate(['/quiz']);
  }
}
