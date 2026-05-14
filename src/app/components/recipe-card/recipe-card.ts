import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Recipe } from '../../models/recipe.model';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink, TruncatePipe, HighlightDirective],
  templateUrl: './recipe-card.html',
  styleUrl: './recipe-card.scss'
})
export class RecipeCard {
  recipe = input.required<Recipe>();
  cardClick = output<number>();

  readonly categoryLabels: Record<string, string> = {
    main: 'Горячее',
    soup: 'Суп',
    dessert: 'Десерт',
    drink: 'Напиток',
    salad: 'Салат',
    snack: 'Закуска'
  };

  onCardClick(): void {
    this.cardClick.emit(this.recipe().id);
  }
}
