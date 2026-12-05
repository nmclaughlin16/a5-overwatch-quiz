import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Quiz } from './components/quiz/quiz'
import { Results } from './components/results/results'

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'quiz', component: Quiz },
    { path: 'results', component: Results },
    { path: '**', redirectTo: '' },
];
