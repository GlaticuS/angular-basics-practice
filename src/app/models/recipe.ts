export interface Recipe {
  id: number;
  name: string;
  image: string;
  description: string;
  category: RecipeCategory;
  cookingTimeMinutes: number;
  servings: number;
  difficulty: 'легко' | 'средне' | 'сложно';
  ingredients: string[];
  steps: string[];
  tags: string[];
}

export type RecipeCategory = 'завтрак' | 'суп' | 'горячее' | 'десерт' | 'напиток';
