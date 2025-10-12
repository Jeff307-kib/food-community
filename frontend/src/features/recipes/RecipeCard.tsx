import {
  StarIcon,
  Clock,
  Users,
  Bookmark,
  MoreVertical,
  Pencil,
  Trash,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { format } from "date-fns";
import RecipeModal from "./RecipeModal";
import type { Recipe } from "@/types/recipes.d";
import type { User } from "@/types/users.d";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDeleteRecipeMutation } from "@/api/apiSlice";
import { useSetFavorite } from "@/hooks/useSetFavoirte";
import { useUnSetFavorite } from "@/hooks/useUnSetFavorite";

interface RecipeCardProps {
  recipe: Recipe;
  user?: User;
}

const RecipeCard = ({ recipe, user }: RecipeCardProps) => {
  const backendURL = "http://localhost/foodFusionCommunity/backend/public/";
  console.log("Recipe ", recipe);

  //handle edit recipe
  const [isEdit, setIsEdit] = useState(false);

  const handleEdit = () => {
    setIsEdit(!isEdit);
  };

  //handle delete recipe
  const [deleteRecipe] = useDeleteRecipeMutation();

  const handleDelete = async () => {
    try {
      await deleteRecipe(recipe.id).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  //Save Recipe
  const favorites = recipe.favorites;
  const unSetFavorite = useUnSetFavorite();
  const setFavorite = useSetFavorite();

  useEffect(() => {
    favorites.map((favorite) => {
      if (favorite.user_id === user?.id) {
        setIsSaved(true);
      }
    });
  }, [recipe, user, favorites]);

  const [isSaved, setIsSaved] = useState(false);

  const toggleSave = () => {
    if (!user) return;
    if (isSaved) {
      unSetFavorite({ recipeId: recipe.id, userId: user.id });
      console.log("Recipe removed from favorite!");
    } else {
      setFavorite({ recipeId: recipe.id, userId: user.id });
      console.log("Recipe added to favorite!");
    }
    setIsSaved(!isSaved);
  };

  const savedClass = isSaved
    ? "w-5 h-5 text-gray-700 fill-food"
    : "w-5 h-5 text-gray-700";
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
      <RecipeModal open={isEdit} setOpen={setIsEdit} recipe={recipe} />
      {/* Image */}
      <div className="relative h-56 w-full">
        <img
          src={`${backendURL}${recipe.image_url}`}
          alt={recipe.title}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* More Actions Popover */}
        {recipe.user.id === user?.id && (
          <Popover>
            <PopoverTrigger asChild>
              {/* The absolute positioning and styling from your recipe card */}
              <button className="absolute top-2 right-10 bg-white/80 hover:bg-white rounded-full p-1 shadow cursor-pointer z-10">
                <MoreVertical className="w-5 h-5 text-gray-700" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end" // Align to the right of the trigger
              className="w-32 p-2 z-20" // Matches your desired styling
            >
              <div className="flex flex-col space-y-2">
                {/* EDIT Button */}
                <button
                  className="text-left text-sm text-gray-700 hover:text-food flex items-center gap-2 px-2 py-1 rounded-sm hover:bg-gray-50 transition-colors"
                  onClick={handleEdit}
                >
                  <Pencil className="h-4 w-4" /> Edit
                </button>

                {/* DELETE Button with AlertDialog */}
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button
                      className="text-left text-sm text-red-600 hover:text-red-700 flex items-center gap-2 px-2 py-1 rounded-sm hover:bg-red-50 transition-colors"
                      // Prevent Popover from closing when clicking the trigger to open the Dialog
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <Trash className="h-4 w-4" /> Delete
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete the post and remove its data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete}>
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </PopoverContent>
          </Popover>
        )}

        {/* Save Button (Bookmark Icon Only) */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                className="absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full p-1 shadow cursor-pointer"
                onClick={toggleSave}
                disabled={!user}
              >
                <Bookmark className={savedClass} />
              </button>
            </TooltipTrigger>

            <TooltipContent>
              {!user
                ? "Login to save recipes"
                : isSaved
                ? "Remove from saved recipes"
                : "Save this recipe"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <Link
          to={`/recipes/${recipe.id}`}
          className="text-lg font-bold text-gray-800 line-clamp-1 hover:text-food transition-colors"
        >
          {recipe.title}
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-1">
          {recipe.tags?.slice(0, 3).map((tag) => (
            <span
              key={tag.id}
              className="bg-food/10 text-food text-xs font-medium px-2 py-1 rounded-full"
            >
              {tag.name}
            </span>
          ))}

          {recipe.tags && recipe.tags.length > 3 && (
            <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
              +{recipe.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-2 text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{recipe.avgRating}</span> {/* dynamic rating later */}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.cook_time} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>Serves {recipe.servings}</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-2 text-gray-500 text-sm line-clamp-2">
          {recipe.description}
        </p>

        {/* Author Info with Date */}
        <div className="flex items-center mt-3 gap-2">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={`${backendURL}${recipe.user?.profile_url}`}
              alt={recipe.user?.name || "User"}
            />
            <AvatarFallback className="bg-gray-200 text-gray-600">
              {recipe.user?.name?.charAt(0) || "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-gray-800 text-lg">
              {recipe.user.name}
            </span>
            <span className="text-xs text-gray-500">
              {format(new Date(recipe.created_at), "MMM d yyyy")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
