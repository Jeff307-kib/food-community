import { useParams } from "react-router-dom";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Badge } from "@/components/ui/badge";
import {
  StarIcon,
  Clock,
  Users,
  ArrowLeft,
  Check,
  CookingPot,
  FileText,
  CheckSquare,
  ChefHat,
  NotebookPen,
  Share2,
  MoreVertical,
  Pencil,
  Trash,
} from "lucide-react";
import { format } from "date-fns";
import { useGetRecipeByIdQuery } from "@/api/apiSlice";
import { useAddRatingMutation } from "@/api/apiSlice";
import { useAddCommentMutation } from "@/api/apiSlice";
import { useDeleteCommentMutation } from "@/api/apiSlice";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import EditComment from "@/features/utils/EditComment";
import type { Comment } from "@/types/recipes";

const SingleRecipe = () => {
  const backendURL = "http://localhost/foodFusionCommunity/backend/public/";
  const navigate = useNavigate();
  const { recipeId } = useParams();
  const { user } = useSelector((state: RootState) => state.auth);

  const {
    data: recipeRes,
    isLoading,
    isError,
    error,
  } = useGetRecipeByIdQuery(recipeId!);
  const recipe = recipeRes?.data;

  const ingredients = recipe?.ingredients ? JSON.parse(recipe.ingredients) : [];
  const steps = recipe?.steps ? JSON.parse(recipe?.steps) : [];

  // rating & comment state
  const isOwner = recipe?.user.id === user?.id;
  const ratingValues = recipe?.rating.map((r) => Number(r.rating)) ?? [];

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (recipe?.rating && user?.id) {
      const userRating = recipe.rating.find((r) => r.user_id === user.id);
      if (userRating) {
        setRating(Number(userRating.rating));
      } else {
        setRating(0);
      }
    }
  }, [user?.id, recipe?.rating]);

  // handle add rating
  const [addRating] = useAddRatingMutation();

  const handleAddRating = async (value: string) => {
    try {
      await addRating({
        rating: value,
        user_id: user?.id ?? "",
        recipe_id: recipeId ?? "",
      }).unwrap();
      console.log("Rating added!", value);
    } catch (err) {
      console.error(err);
    }
  };

  // handle add Comment
  const [addComment] = useAddCommentMutation();
  const handleAddComment = async () => {
    try {
      await addComment({
        comment: comment,
        user_id: user?.id ?? "",
        recipe_id: recipeId ?? "",
      }).unwrap();
      setComment("");
      toast.success("Comment Added", {
        description: "Your comment has been successfully posted.",
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to Add Comment", {
        description: "Could not post comment. Please try again.",
      });
    }
  };

  //SHARE FUNCTIONALITY
  const handleShare = async () => {
    const shareData = {
      title: recipe?.title || "Check out this recipe!",
      text: `Try this delicious recipe: ${recipe?.title || "Recipe"}!`,
      url: window.location.href, // The current URL of the recipe page
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Web Share failed:", err);
      }
    } else {
      // Fallback: Copy link to clipboard
      try {
        await navigator.clipboard.writeText(shareData.url);

        toast.success("Link Copied! 📋", {
          description: "The recipe link has been copied to your clipboard.",
        });
      } catch (err) {
        console.error("Failed to copy:", err);

        toast.error("Sharing Failed", {
          description: "Could not copy link to clipboard.",
        });
      }
    }
  };

  // COMMENT ACTION HANDLERS (Placeholders)
  const [editOpen, setEditOpen] = useState(false);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);

  const handleEdit = (comment: Comment) => {
    setSelectedComment(comment);
    setEditOpen(true);
  };

  const handleCloseEdit = () => {
    setEditOpen(false);
    setSelectedComment(null);
  };

  const [deleteComment] = useDeleteCommentMutation();

  const handleDelete = async (commentId: string) => {
    try {
      await deleteComment({ commentId }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };
  // END COMMENT ACTION HANDLERS

  const difficultyColor =
    recipe?.difficulty === "Easy"
      ? "bg-green-100 text-green-700 border-green-300"
      : recipe?.difficulty === "Medium"
      ? "bg-yellow-100 text-yellow-700 border-yellow-300"
      : "bg-red-100 text-red-700 border-red-300";

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="mt-4 h-6 w-1/2" />
        <Skeleton className="mt-2 h-4 w-1/3" />
      </div>
    );
  }

  if (isError || !recipe) {
    console.error(error);
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 text-center">
        <p className="text-red-600 font-medium">Could not load recipe.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      {/* 1. Back Button (Top-Left on Body) */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-20 left-4 flex items-center gap-2
             bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full
             shadow-md text-gray-700 hover:text-food transition cursor-pointer z-20"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* 2. Share Button (Top-Right on Body) */}
      <div className="absolute top-20 right-4 flex gap-2 z-20">
        <Button
          size="icon"
          onClick={handleShare}
          variant="default"
          className="bg-white/80 hover:bg-white backdrop-blur-sm shadow-md rounded-full w-10 h-10 text-gray-700 hover:text-food transition"
          title="Share Recipe"
        >
          <Share2 className="w-5 h-5" />
        </Button>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 relative">
            <a
              href={`${backendURL}${recipe.image_url}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${backendURL}${recipe.image_url}`}
                alt={recipe.title}
                className="object-cover w-[400px] h-[400px] rounded-3xl shadow-md"
              />
            </a>
          </div>

          <div className="flex-1 space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-food">{recipe.title}</h1>

              <div className="flex flex-wrap gap-2">
                {recipe.tags?.map((tag) => (
                  <Badge
                    key={tag.id}
                    className="bg-food/10 text-food text-xs font-medium px-2 py-1 rounded-full"
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.cook_time} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>Serves {recipe.servings}</span>
                </div>
                <Badge
                  variant="outline"
                  className={`border ${difficultyColor}`}
                >
                  {recipe.difficulty}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.floor(+recipe?.avgRating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
              <span className="text-gray-700 font-medium">
                {recipe?.avgRating}
              </span>
              <span className="text-gray-400 text-sm">
                {ratingValues.length} reviews
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src={`${backendURL}${recipe.user?.profile_url}`}
                  alt={recipe.user?.name || "User"}
                />
                <AvatarFallback>
                  {recipe.user?.name?.charAt(0) || "?"}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-gray-800">{recipe.user?.name}</p>
                <p className="text-sm text-gray-500">
                  {format(new Date(recipe.created_at), "MMM d yyyy")}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                Description <FileText className="w-6 h-6 text-food" />
              </h2>
              <p className="text-gray-700">{recipe.description}</p>
            </div>
          </div>
        </div>
        <hr />

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <CookingPot className="w-6 h-6 text-food" /> Ingredients
          </h2>
          <ul className="list-none space-y-2 text-gray-700">
            {ingredients.map(
              (ing: { name: string; quantity: string }, idx: number) => (
                <li key={idx} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-food" />
                  <span>
                    {ing.quantity} {ing.name}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="my-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <ChefHat className="w-6 h-6 text-food" /> Steps
          </h2>
          <ol className="list-decimal list-inside space-y-4 text-gray-700">
            {steps.map((step: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckSquare className="w-5 h-5 mt-1 text-food" />
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {recipe.notes && (
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <NotebookPen className="w-6 h-6 text-food" /> Notes
            </h2>
            <p className="text-gray-700"> - {recipe.notes}</p>
          </div>
        )}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Rate This Recipe</h2>
        <TooltipProvider>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => {
              const newRating = rating === star ? 0 : star;

              return (
                <Tooltip key={star}>
                  <TooltipTrigger asChild>
                    <StarIcon
                      className={`w-6 h-6 ${
                        isOwner || !user
                          ? "text-gray-300 cursor-not-allowed"
                          : rating >= star
                          ? "fill-amber-400 text-amber-400 cursor-pointer"
                          : "text-gray-300 cursor-pointer"
                      }`}
                      onClick={() => {
                        if (isOwner || !user) return;
                        setRating(newRating);
                        handleAddRating(newRating.toString());
                      }}
                    />
                  </TooltipTrigger>

                  {/* Tooltip Conditions */}
                  {(isOwner || !user) && (
                    <TooltipContent>
                      <p>
                        {isOwner
                          ? "You cannot rate your own recipe."
                          : "Log in to rate this recipe."}
                      </p>
                    </TooltipContent>
                  )}
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4 select-none">Leave a Comment</h2>
        <Textarea
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <span>
              <Button
                className="mt-2 bg-food text-white hover:bg-food/90"
                onClick={handleAddComment}
                disabled={!comment || !user}
              >
                Submit
              </Button>
            </span>
          </TooltipTrigger>

          {!user && (
            <TooltipContent>
              <p>Log in to post a comment</p>
            </TooltipContent>
          )}
        </Tooltip>
      </div>

      <div className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>
        {recipe.comments.map((comment) => (
          <div
            key={comment.id}
            className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm border border-food/20 hover:shadow-md transition-shadow duration-200"
          >
            {/* Avatar */}
            <Avatar className="h-12 w-12 ring-2 ring-food/20 flex-shrink-0">
              <AvatarImage
                src={`${backendURL}${comment.user.profile_url}`}
                alt={comment.user.name}
              />
              <AvatarFallback className="text-sm font-semibold bg-food/10 text-food">
                {comment.user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* Content & Actions */}
            <div className="flex-1 space-y-2">
              {/* Header: Name + Vertical Menu */}
              <div className="flex items-start justify-between">
                <p className="font-semibold text-gray-900 text-sm sm:text-base">
                  {comment.user.name}
                </p>

                {/* Vertical Dropdown Menu (only visible to comment owner) */}
                {(comment.user.id === user?.id ||
                  recipe.user.id === user?.id) && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors flex-shrink-0">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-32">
                      {/* Edit */}
                      {comment.user.id === user?.id && (
                        <>
                          <DropdownMenuItem
                            onClick={() => handleEdit(comment)}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <Pencil className="h-4 w-4" /> Edit
                          </DropdownMenuItem>
                        </>
                      )}
                      {/* Delete with Alert Dialog */}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <DropdownMenuItem
                            onSelect={(e) => e.preventDefault()}
                            className="flex items-center gap-2 text-red-600 focus:text-red-600 cursor-pointer"
                          >
                            <Trash className="h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </AlertDialogTrigger>

                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will
                              permanently delete the comment.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(comment.id)}
                            >
                              Continue
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>

              {/* Comment Text */}
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {comment.comment}
              </p>

              {/* Date (Moved to bottom right) */}
              <div className="flex justify-end">
                <p className="text-[11px] text-gray-400 tracking-wide mt-1">
                  {format(new Date(comment.created_at), "MMM d, yyyy")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedComment && (
        <EditComment
          label={"recipe"}
          open={editOpen}
          setOpen={handleCloseEdit}
          initialText={selectedComment.comment}
          commentId={selectedComment.id}
        />
      )}
    </div>
  );
};

export default SingleRecipe;
