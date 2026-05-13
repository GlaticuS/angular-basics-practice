import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { TagListComponent } from '../../components/tag-list/tag-list.component';
import { RECIPES } from '../../data/recipes';
import { PrepTimePipe } from '../../pipes/prep-time.pipe';

@Component({
  selector: 'app-recipe-details',
  imports: [RouterLink, PrepTimePipe, TagListComponent],
  templateUrl: './recipe-details.component.html',
  styleUrl: './recipe-details.component.css',
})
export class RecipeDetailsComponent {
  private readonly route = inject(ActivatedRoute);

  readonly recipe = computed(() => {
    const recipeId = Number(this.route.snapshot.paramMap.get('id'));

    return RECIPES.find((recipe) => recipe.id === recipeId);
  });
}
