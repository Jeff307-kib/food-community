import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { MoreVertical, Pencil, Trash, Heart, ThumbsUp } from "lucide-react";
import { useSelector } from "react-redux";

import type { Cookbook } from "@/types/cookbook.d";
import type { RootState } from "@/app/store";
import EditPostModal from "@/features/cookbook/EditPostModal";
import { useDeleteCookbookPostMutation } from "@/api/apiSlice";
import { useNavigate } from "react-router-dom";
import { useGiveReaction } from "@/hooks/useGiveReaction";
import { useRemoveReaction } from "@/hooks/useRemoveReaction";

interface PostCardProps {
  post: Cookbook;
}

const PostCard = ({ post }: PostCardProps) => {
  const navigate = useNavigate();
  const backendURL = "http://localhost/foodFusionCommunity/backend/public/";
  const { user } = useSelector((state: RootState) => state.auth);

  // Reaction state
  const [userReacted, setUserReacted] = useState(false);

  useEffect(() => {
    if (post.reactions.length > 0) {
      post.reactions.map((post) => {
        if (post.user_id === user?.id) {
          setUserReacted(true);
        } else {
          setUserReacted(false);
        }
      });
    }
  }, [post.reactions, user]);

  // Toggle reaction
  const giveReaction = useGiveReaction({ postId: post.id });
  const removeReaction = useRemoveReaction({ postId: post.id });
  const toggleReaction = () => {
    if (userReacted) {
      // setReaction(reaction - 1);
      removeReaction();
      setUserReacted(false);
      console.log("Reaction removed");
    } else {
      // setReaction(reaction + 1);
      giveReaction();
      setUserReacted(true);
      console.log("Reaction added");
    }
    // TODO: Connect to backend API
  };

  // Type badge colors
  const typeStyles: Record<string, string> = {
    Question: "bg-blue-500",
    Tip: "bg-green-500",
    Experience: "bg-purple-500",
  };

  // Reaction icon
  const ReactionIcon = post.post_type === "Question" ? ThumbsUp : Heart;
  const reactionBg = userReacted
    ? post.post_type === "Question"
      ? "bg-blue-100"
      : "bg-red-100"
    : "";
  const reactionColor = userReacted
    ? post.post_type === "Question"
      ? "text-blue-500"
      : "text-red-500"
    : "text-gray-400";

  //handle edit post
  const [editOpen, setEditOpen] = useState(false);

  const handleEdit = () => {
    setEditOpen(!editOpen);
  };

  // Handle delete
  const [deleteCookbookPost] = useDeleteCookbookPostMutation();
  const handleDelete = async () => {
    try {
      await deleteCookbookPost(post.id).unwrap();
      console.log("Post Deleted!");
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col relative p-4 space-y-3">
      <EditPostModal post={post} open={editOpen} setOpen={handleEdit} />
      {/* 1. Header: Badge, Title, More Options */}
      <div className="flex items-center gap-3">
        {/* Type Badge */}
        <div
          className={`flex-shrink-0 ${
            typeStyles[post.post_type] || "bg-gray-500"
          } text-white text-xs font-medium px-2 py-1 rounded-full`}
        >
          {post.post_type}
        </div>

        {/* Title with Tooltip */}
        <Tooltip>
          <TooltipTrigger
            className="flex-grow min-w-0"
            onClick={() => navigate(`/cookbook/${post.id}`)}
          >
            <h2 className="text-lg font-bold truncate text-left cursor-pointer">
              {post.title}
            </h2>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-xs">{post.title}</p>
          </TooltipContent>
        </Tooltip>

        {/* More Options for Owner */}
        {post.user.id === user?.id && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors flex-shrink-0">
                <MoreVertical className="h-5 w-5" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-32">
              {/* Edit */}
              <DropdownMenuItem
                onClick={handleEdit}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Pencil className="h-4 w-4" /> Edit
              </DropdownMenuItem>

              {/* Delete */}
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
                      This action cannot be undone. This will permanently delete
                      the post.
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
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* 2. Content/Description */}
      <p className="text-gray-700 text-sm line-clamp-4 flex-grow">
        {post.content}
      </p>

      {/* 3. Author & Stats */}
      <div className="pt-2 border-t border-gray-100 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={backendURL + post.user.profile_url || ""}
              alt={post.user.name}
            />
            <AvatarFallback className="bg-gray-200 text-gray-600">
              {post.user.name?.charAt(0) || "?"}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{post.user.name}</p>
            <p className="text-xs text-gray-500">
              {format(new Date(post.created_at), "MMM d yyyy")}
            </p>
          </div>
        </div>

        {/* Stats & Reaction */}
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1">
            💬 {post.comments.length}
          </div>

          {/* Reaction Button */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span>
                  <button
                    onClick={user ? toggleReaction : undefined}
                    disabled={!user}
                    className={`flex items-center gap-1 px-2 py-1 rounded-full transition cursor-pointer ${
                      user ? reactionBg : "opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <ReactionIcon
                      className={`w-5 h-5 ${
                        user ? reactionColor : "text-gray-400"
                      }`}
                    />
                    <span
                      className={userReacted ? "font-medium" : "text-gray-500"}
                    >
                      {post.reactions.length}
                    </span>
                  </button>
                </span>
              </TooltipTrigger>

              <TooltipContent>
                {!user
                  ? "Log in to react to this post."
                  : userReacted
                  ? "You’ve reacted! Click again to remove it."
                  : "Click to react to this post!"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
