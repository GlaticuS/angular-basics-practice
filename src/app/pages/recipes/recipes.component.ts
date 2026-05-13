import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipeCardComponent } from '../../components/recipe-card/recipe-card.component';
import { RECIPE_CATEGORIES, RECIPES } from '../../data/recipes';
import { Recipe, RecipeCategory } from '../../models/recipe';

@Component({
  selector: 'app-recipes',
  imports: [FormsModule, RecipeCardComponent],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css',
})
export class RecipesComponent {
  readonly categories = RECIPE_CATEGORIES;
  readonly maxCookingTime = 60;
  readonly selectedFavorite = signal('');

  category: RecipeCategory | 'все' = 'все';
  maxTime = this.maxCookingTime;
  search = '';

  get filteredRecipes(): Recipe[] {
    const normalizedSearch = this.search.trim().toLowerCase();

    return RECIPES.filter((recipe) => {
      const matchesCategory = this.category === 'все' || recipe.category === this.category;
      const matchesTime = recipe.cookingTimeMinutes <= this.maxTime;
      const matchesSearch = recipe.name.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesTime && matchesSearch;
    });
  }

  saveFavorite(recipe: Recipe): void {
    this.selectedFavorite.set(recipe.name);
  }
}
