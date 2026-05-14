import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecipeCard } from '../../components/recipe-card/recipe-card';
import { RECIPES } from '../../data/recipes.data';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RecipeCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  readonly featured: Recipe[] = RECIPES.slice(0, 3);
}
