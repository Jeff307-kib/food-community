import { useState, useMemo } from "react";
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
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import RecipeSkeleton from "@/features/recipes/RecipeSkeleton";
import RecipeCard from "@/features/recipes/RecipeCard";
import { useGetRecipesQuery } from "@/api/apiSlice";
import { useGetTagsQuery } from "@/api/apiSlice";
import { useGetCuisinesQuery } from "@/api/apiSlice";
import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import RecipeModal from "@/features/recipes/RecipeModal";

export default function RecipesPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  const { data: tags } = useGetTagsQuery();
  const { data: cuisines } = useGetCuisinesQuery();
  const {
    data: recipesData,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetRecipesQuery();

  // --- Filtering states ---
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [tag, setTag] = useState("");
  const [difficulty, setDifficulty] = useState("");

  // --- Pagination states ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // --- Filtering logic ---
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

  // --- Pagination slicing ---
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecipes = filteredRecipes.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // --- Render recipe cards ---
  let recipes;
  if (isLoading) {
    recipes = <RecipeSkeleton />;
  } else if (isSuccess) {
    recipes = paginatedRecipes.map((recipe) => (
      <RecipeCard key={recipe.id} recipe={recipe} user={user!} />
    ));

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
          Something went wrong. Please try again.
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

  // --- Pagination handlers ---
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  //handle add recipe
  const [shareOpen, setShareOpen] = useState(false);

  const handleShareRecipe = () => {
    setShareOpen(!shareOpen);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Banner */}
      <div className="h-48 w-full bg-food rounded-3xl flex items-center justify-center text-white shadow-md">
        <h1 className="text-3xl font-extrabold">What to Cook?</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food flex-1 min-w-[200px]"
        />

        <Select value={cuisine} onValueChange={setCuisine}>
          <SelectTrigger className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food min-w-[160px] flex-1 sm:flex-none">
            <SelectValue placeholder="Cuisine" />
          </SelectTrigger>
          <SelectContent>
            {cuisines?.data.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={tag} onValueChange={setTag}>
          <SelectTrigger className="rounded-lg border border-gray-300 focus-visible:ring-2 focus-visible:ring-food min-w-[160px] flex-1 sm:flex-none">
            <SelectValue placeholder="Tag" />
          </SelectTrigger>
          <SelectContent>
            {tags?.data.map((t) => (
              <SelectItem key={t.id} value={t.name}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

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
            setCurrentPage(1);
          }}
        >
          View All
        </Button>

        {/* Add Recipe Button */}
        {/* <Button
          onClick={handleShareRecipe}
          className="bg-food text-white hover:bg-food/90 cursor-pointer"
          disabled={!user}
        >
          Share Your Recipe
        </Button> */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Button
                  onClick={handleShareRecipe}
                  className="bg-food text-white hover:bg-food/90 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={!user}
                >
                  Share Your Recipe
                </Button>
              </span>
            </TooltipTrigger>

            {!user && (
              <TooltipContent className="bg-gray-800 text-white">
                Please log in to share your recipe
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Recipe Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recipes}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination>
          <PaginationContent className="flex justify-center mt-6">
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handlePrev();
                }}
                className={
                  currentPage === 1 ? "opacity-50 pointer-events-none" : ""
                }
              />
            </PaginationItem>

            {Array.from({ length: totalPages }).map((_, index) => (
              <PaginationItem key={index}>
                <Button
                  variant={currentPage === index + 1 ? "default" : "ghost"}
                  className="px-4"
                  onClick={() => handlePageClick(index + 1)}
                >
                  {index + 1}
                </Button>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNext();
                }}
                className={
                  currentPage === totalPages
                    ? "opacity-50 pointer-events-none"
                    : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
      <RecipeModal open={shareOpen} setOpen={handleShareRecipe} />
    </div>
  );
}
