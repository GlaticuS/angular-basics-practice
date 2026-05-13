import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { RecipeDetailsComponent } from './pages/recipe-details/recipe-details.component';
import { RecipesComponent } from './pages/recipes/recipes.component';

export const routes: Routes = [
  {
    path: '',
    title: 'Главная — Книга рецептов',
    component: HomeComponent,
  },
  {
    path: 'recipes',
    title: 'Рецепты — Книга рецептов',
    component: RecipesComponent,
  },
  {
    path: 'recipes/:id',
    title: 'Рецепт — Книга рецептов',
    component: RecipeDetailsComponent,
  },
  {
    path: 'about',
    title: 'О проекте — Книга рецептов',
    component: AboutComponent,
  },
  {
    path: '**',
    title: '404 — Книга рецептов',
    component: NotFoundComponent,
  },
];
