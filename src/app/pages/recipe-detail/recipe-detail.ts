import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Recipe } from '../../models/recipe.model';
import { RECIPES } from '../../data/recipes.data';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss'
})
export class RecipeDetail implements OnInit {
  recipe = signal<Recipe | null>(null);

  readonly categoryLabels: Record<string, string> = {
    main: 'Горячее',
    soup: 'Суп',
    dessert: 'Десерт',
    drink: 'Напиток',
    salad: 'Салат',
    snack: 'Закуска'
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.recipe.set(RECIPES.find(r => r.id === id) ?? null);
  }
}
