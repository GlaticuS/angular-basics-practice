import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HighlightOnHoverDirective } from '../../directives/highlight-on-hover.directive';
import { Recipe } from '../../models/recipe';
import { PrepTimePipe } from '../../pipes/prep-time.pipe';
import { TagListComponent } from '../tag-list/tag-list.component';

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink, HighlightOnHoverDirective, PrepTimePipe, TagListComponent],
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.css',
})
export class RecipeCardComponent {
  recipe = input.required<Recipe>();
  favoriteChanged = output<Recipe>();

  markFavorite(): void {
    this.favoriteChanged.emit(this.recipe());
  }
}
