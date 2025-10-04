import type { User } from "@/types/users.d";

export interface RecipeMutationResponse {
    success : boolean,
    message: string,
}

export interface Tag {
    id: string,
    name: string,
}

export interface Cuisine {
    id: string,
    name: string,
}

export interface GetTagsResponse {
    success : boolean,
    message: string,
    data: Tag[],
}

export interface GetCuisinesResponse {
    success : boolean,
    message: string,
    data: Cuisine[],
}

export interface Recipe {
    id: string,
    cuisine_id: string,
    title: string,
    description: string,
    cook_time: number,
    difficulty: string,
    vegan: boolean,
    servings: number,
    // ingredients: { name: string; quantity: string }[];
    ingredients: string;
    steps: string,
    notes: string,
    image_url: string,
    created_at: string,
    updated_at: string,
    tags: Tag[] | [],
    user: User,
    rating: Rating[] | [],
    avgRating: string,
    comments: Comment[] | [],
    favorites: Favorite[] | []
}

export interface GetRecipesResponse {
    success : boolean,
    message: string,
    data: Recipe[] | [],
}

export interface EditRecipe {
    recipeId: string,
    data: FormData,
}

export interface GetRecipeByIdResponse {
    success : boolean,
    message: string,
    data: Recipe,
}

export interface AddRating {
    rating: string,
    recipe_id: string,
    user_id: string,
}

export interface Rating {
    id: string,
    recipe_id: string,
    user_id: string,
    rating: string,
    created_at: string,
}

export interface AddComment {
    comment: string,
    recipe_id: string,
    user_id: string,
}

export interface Comment {
    id: string,
    recipe_id: string,
    comment: string,
    created_at: string,
    user: User
}

export interface SetFavorite {
    userId: string,
    recipeId: string,
}

export interface Favorite {
    id: string,
    user_id: string,
    recipe_id: string,
    created_at: string,
}