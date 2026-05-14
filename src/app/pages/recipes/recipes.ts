import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipeCard } from '../../components/recipe-card/recipe-card';
import { RECIPES } from '../../data/recipes.data';
import { Recipe, RecipeCategory } from '../../models/recipe.model';

@Component({
  selector: 'app-recipes',
  imports: [FormsModule, RecipeCard],
  templateUrl: './recipes.html',
  styleUrl: './recipes.scss'
})
export class Recipes {
  readonly allRecipes: Recipe[] = RECIPES;

  searchName = signal('');
  selectedCategory = signal<RecipeCategory | ''>('');

  readonly categories: { value: RecipeCategory | ''; label: string }[] = [
    { value: '', label: 'Все категории' },
    { value: 'main', label: 'Горячее' },
    { value: 'soup', label: 'Суп' },
    { value: 'dessert', label: 'Десерт' },
    { value: 'drink', label: 'Напиток' },
    { value: 'salad', label: 'Салат' },
    { value: 'snack', label: 'Закуска' },
  ];

  readonly filtered = computed(() => {
    const name = this.searchName().toLowerCase().trim();
    const category = this.selectedCategory();
    return this.allRecipes.filter(r => {
      const matchesName = !name || r.name.toLowerCase().includes(name);
      const matchesCategory = !category || r.category === category;
      return matchesName && matchesCategory;
    });
  });

  get searchNameValue(): string { return this.searchName(); }
  set searchNameValue(v: string) { this.searchName.set(v); }

  get selectedCategoryValue(): RecipeCategory | '' { return this.selectedCategory(); }
  set selectedCategoryValue(v: RecipeCategory | '') { this.selectedCategory.set(v); }

  clearFilters(): void {
    this.searchName.set('');
    this.selectedCategory.set('');
  }
}
