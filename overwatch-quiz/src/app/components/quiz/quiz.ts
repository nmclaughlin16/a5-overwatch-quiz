import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz';

@Component({
  selector: 'app-quiz',
  imports: [],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class Quiz {
  quizService = inject(QuizService);
  private router = inject(Router);

  index = signal(0);
  selected = signal<string | null>(null);
  question = computed(() => this.quizService.questions()[this.index()]);
  isLast = computed(() => this.index() === this.quizService.questions().length - 1);

  constructor() {
    // Landed here directly (e.g. page refresh) with no quiz in progress
    if (this.quizService.questions().length === 0) {
      this.router.navigate(['/']);
    }
  }

  choose(option: string) {
    if (this.selected() !== null) return; // already answered
    this.selected.set(option);
    this.quizService.picks.update((p) => [...p, option]);
  }

  next() {
    if (this.isLast()) {
      this.router.navigate(['/results']);
    } else {
      this.index.update((i) => i + 1);
      this.selected.set(null);
    }
  }
}