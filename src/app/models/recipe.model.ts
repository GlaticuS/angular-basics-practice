export type RecipeCategory = 'main' | 'soup' | 'dessert' | 'drink' | 'salad' | 'snack';

export interface Recipe {
  id: number;
  name: string;
  image: string;
  description: string;
  category: RecipeCategory;
  cookTime: number;
  ingredients: string[];
  steps: string[];
}
