import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import RecipeSkeleton from "@/features/recipes/RecipeSkeleton";
import RecipeCard from "@/features/recipes/RecipeCard";
import { useGetRecipesQuery } from "@/api/apiSlice";
import { useGetTagsQuery } from "@/api/apiSlice";
import { useGetCuisinesQuery } from "@/api/apiSlice";
import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

export default function RecipesPage() {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  if (!user) {
    navigate("/");
  }

  const { data: tags } = useGetTagsQuery();
  const { data: cuisines } = useGetCuisinesQuery();

  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [tag, setTag] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const {
    data: recipesData,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetRecipesQuery();

  const filteredRecipes = useMemo(() => {
    if (!recipesData?.data) return [];

    return recipesData.data.filter((recipe) => {
      const matchesSearch = recipe.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCuisine = cuisine ? recipe.cuisine_id === cuisine : true;

      const matchesTag = tag
        ? recipe.tags?.some((t) => t.name.toLowerCase() === tag.toLowerCase())
        : true;

      const matchesDifficulty = difficulty
        ? recipe.difficulty.toLowerCase() === difficulty.toLowerCase()
        : true;

      return matchesSearch && matchesCuisine && matchesTag && matchesDifficulty;
    });
  }, [recipesData, search, cuisine, tag, difficulty]);

  let recipes;
  if (isLoading) {
    recipes = <RecipeSkeleton />;
  } else if (isSuccess) {
    recipes = filteredRecipes.map(
      (recipe) =>
        user && <RecipeCard key={recipe.id} recipe={recipe} user={user} />
    );

    if (filteredRecipes.length === 0) {
      recipes = (
        <p className="text-center text-food text-3xl col-span-full">
          No recipes found.
        </p>
      );
    }
  } else if (isError) {
    console.error("Recipe Fetch Error: ", error);
    recipes = (
      <div className="text-center py-10">
        <p className="text-red-600 font-medium">
          "Something went wrong. Please try again."
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-food text-white rounded-lg hover:bg-food/90"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Banner */}
      <div className="h-48 w-full bg-food rounded-3xl flex items-center justify-center text-white shadow-md">
        <h1 className="text-3xl font-extrabold">What to Cook?</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <Input
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food flex-1 min-w-[200px]"
        />

        {/* Cuisine */}
        <Select value={cuisine} onValueChange={setCuisine}>
          <SelectTrigger className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food min-w-[160px] flex-1 sm:flex-none">
            <SelectValue placeholder="Cuisine" />
          </SelectTrigger>
          <SelectContent>
            {cuisines?.data.map((cuisine) => (
              <SelectItem value={cuisine.id}>{cuisine.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Tags */}
        <Select value={tag} onValueChange={setTag}>
          <SelectTrigger className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food min-w-[160px] flex-1 sm:flex-none">
            <SelectValue placeholder="Tag" />
          </SelectTrigger>
          <SelectContent>
            {tags?.data.map((tag) => (
              <SelectItem value={tag.name}>{tag.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Difficulty */}
        <Select value={difficulty} onValueChange={setDifficulty}>
          <SelectTrigger className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food min-w-[160px] flex-1 sm:flex-none">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          className="ml-2 cursor-pointer"
          onClick={() => {
            setSearch("");
            setCuisine("");
            setTag("");
            setDifficulty("");
          }}
        >
          View All
        </Button>
      </div>

      {/* Recipe Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recipes}
      </div>

      {/* Pagination */}
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <Button variant="ghost" className="px-4">
              1
            </Button>
          </PaginationItem>
          <PaginationItem>
            <Button variant="ghost" className="px-4">
              2
            </Button>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
