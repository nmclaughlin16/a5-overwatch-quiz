import { Component, input } from '@angular/core';

@Component({
  selector: 'app-review-item',
  imports: [],
  templateUrl: './review-item.html',
  styleUrl: './review-item.css',
})
export class ReviewItem {
  prompt = input.required<string>();
  correct = input.required<string>();
  picked = input<string>();
}