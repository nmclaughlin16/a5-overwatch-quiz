import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuizService } from '../../services/quiz';
import { ReviewItem } from '../review-item/review-item';

@Component({
  selector: 'app-results',
  imports: [RouterLink, ReviewItem],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  quizService = inject(QuizService);
}