import { Injectable, computed, signal } from '@angular/core';
import { HeroDetail } from './hero';

export interface Question { 
    templateId: string;
    prompt: string;
    //might not have image
    image?: string;
    options: string[];
    correct: string;
}

interface QuestionTemplate {
  id: string;
  prompt: (hero: HeroDetail) => string;
  image?: (hero: HeroDetail, correct: string) => string | undefined;
  eligible?: (hero: HeroDetail) => boolean;
  answers: (hero: HeroDetail) => string[];
  sortNumeric?: boolean;
}

const TEMPLATES: QuestionTemplate[] = [
  {
    id: 'total-health',
    prompt: (h) => `How much total health does ${h.name} have?`,
    answers: (h) => [String(h.hitpoints.total)],
    sortNumeric: true,
  },
  {
    id: 'shields',
    prompt: (h) => `How much shields does ${h.name} have?`,
    eligible: (h) => h.hitpoints.shield > 0,
    answers: (h) => [String(h.hitpoints.shield)],
    sortNumeric: true,
  },
  {
    id: 'major-perk',
    prompt: (h) => `Which of these is one of ${h.name}'s major perks?`,
    answers: (h) => h.perks.major.map((p) => p.name),
  },
  {
    id: 'minor-perk',
    prompt: (h) => `Which of these is one of ${h.name}'s minor perks?`,
    answers: (h) => h.perks.minor.map((p) => p.name),
  },
  {
    id: 'portrait',
    prompt: () => 'Which hero is this?',
    image: (h) => h.portrait,
    answers: (h) => [h.name],
  },
  {
    id: 'ability-icon',
    prompt: () => 'Which ability does this icon show?',
    image: (h, correct) => h.abilities.find((a) => a.name === correct)?.icon,
    answers: (h) => h.abilities.map((a) => a.name),
  },
  {
    id: 'location',
    prompt: (h) => `Where are ${h.name}'s whereabouts?`,
    eligible: (h) => !!h.location && h.location.length < 40,
    answers: (h) => [h.location],
  },
  {
    id: 'age',
    prompt: (h) => `How old is ${h.name}?`,
    eligible: (h) => h.age !== null,
    answers: (h) => [String(h.age)],
    sortNumeric: true,
  },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

//Apparently better than random
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
    questions = signal<Question[]>([]);
    picks = signal<string[]>([]); // the user's chosen option for each question
    score = computed(
    () => this.questions().filter((q, i) => this.picks()[i] === q.correct).length
    );

    start(heroes: HeroDetail[], count = 10): void {
    this.questions.set(this.buildQuiz(heroes, count));
    this.picks.set([]);
    }

  buildQuiz(heroes: HeroDetail[], count = 10): Question[] {
    const questions: Question[] = [];
    const usedHeroes = new Set<string>();
    let attempts = 0;

    while (questions.length < count && attempts < 200) {
      attempts++;
      const template = pick(TEMPLATES);
      const candidates = heroes.filter(
        (h) => !usedHeroes.has(h.key) && (template.eligible?.(h) ?? true)
      );
      if (candidates.length === 0) continue;

      const hero = pick(candidates);
      const question = this.buildQuestion(template, hero, heroes);
      if (question) {
        questions.push(question);
        usedHeroes.add(hero.key);
      }
    }
    return questions;
  }

  private buildQuestion(
    template: QuestionTemplate,
    hero: HeroDetail,
    heroes: HeroDetail[]
    ): Question | null {
    const ownAnswers = template.answers(hero);
    if (ownAnswers.length === 0) return null;
    const correct = pick(ownAnswers);

    // Distractors come only from other heroes that are eligible for this template
    const pool = new Set<string>();
    for (const other of heroes) {
        if (other.key === hero.key) continue;
        if (template.eligible && !template.eligible(other)) continue;
        for (const a of template.answers(other)) pool.add(a);
    }
    ownAnswers.forEach((a) => pool.delete(a));
    if (pool.size < 3) return null;

    const distractors = shuffle([...pool]).slice(0, 3);
    let options = shuffle([correct, ...distractors]);
    if (template.sortNumeric) {
        options = options.sort((a, b) => Number(a) - Number(b));
    }

    return {
        templateId: template.id,
        prompt: template.prompt(hero),
        image: template.image?.(hero, correct),
        options,
        correct,
    };
    }
}

