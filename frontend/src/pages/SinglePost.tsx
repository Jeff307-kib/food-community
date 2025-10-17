import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Share2,
  ThumbsUp,
  Heart,
  Pencil,
  Trash,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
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
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import EditPostModal from "@/features/cookbook/EditPostModal";
import EditComment from "@/features/utils/EditComment";
import { useGetCookbookPostByIdQuery } from "@/api/apiSlice";
import { useAddCookbookCommentMutation } from "@/api/apiSlice";
import { useDeleteCookbookPostMutation } from "@/api/apiSlice";
import { useDeleteCookbookCommentMutation } from "@/api/apiSlice";
import { useNavigate } from "react-router-dom";
import type { CookbookComment } from "@/types/cookbook";
import { useGiveReaction } from "@/hooks/useGiveReaction";
import { useRemoveReaction } from "@/hooks/useRemoveReaction";
import { toast } from "sonner";

// Style map for post types
const typeStyles: Record<string, string> = {
  Question: "bg-blue-500",
  Recipe: "bg-green-500",
  Review: "bg-purple-500",
};

const SinglePost = () => {
  const backendURL = "http://localhost/foodFusionCommunity/backend/public/";
  const { user } = useSelector((state: RootState) => state.auth);
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useGetCookbookPostByIdQuery(
    postId!
  );
  const post = data?.data;
  console.log("Single Post", post);
  const [deleteCookbookPost] = useDeleteCookbookPostMutation();
  const [addCookbookComment] = useAddCookbookCommentMutation();
  const [deleteCookbookComment] = useDeleteCookbookCommentMutation();

  const [editOpen, setEditOpen] = useState(false);
  const [userReacted, setUserReacted] = useState(false);
  // const [reaction, setReaction] = useState(0);
  const [comment, setComment] = useState("");
  const [editComment, setEditComment] = useState(false);
  const [selectedComment, setSelectedComment] =
    useState<CookbookComment | null>(null);
  const giveReaction = useGiveReaction({ postId: postId! });
  const removeReaction = useRemoveReaction({ postId: postId! });

  useEffect(() => {
    if (post && post?.reactions.length > 0) {
      post?.reactions.map((post) => {
        if (post.user_id === user?.id) {
          setUserReacted(true);
        } else {
          setUserReacted(false);
        }
      });
    }
  }, [post, post?.reactions, user]);

  // Conditional returns AFTER hooks
  if (isLoading) {
    return <p className="text-center mt-10 text-gray-500">Loading post...</p>;
  }
  if (isError) {
    console.error(error);
    return (
      <p className="text-center mt-10 text-red-500">Failed to load post.</p>
    );
  }
  if (!post) {
    return <p className="text-center mt-10 text-gray-500">Post not found.</p>;
  }

  // Handlers
  const handleEditOpen = () => setEditOpen(true);
  const handleDelete = async () => {
    try {
      await deleteCookbookPost(post.id).unwrap();
      console.log("Post Deleted!");
      navigate(-1);
    } catch (err) {
      console.error(err);
    }
  };

  //add comment
  const handleAddComment = async () => {
    const formData = new FormData();

    formData.append("postId", post.id);
    formData.append("comment", comment);

    try {
      await addCookbookComment(formData).unwrap();
      setComment('');
    } catch (err) {
      console.error(err);
    }
  };

  //edit comment
  const handleEditComment = (comment: CookbookComment) => {
    setSelectedComment(comment);
    setEditComment(true);
  };

  const handleCloseEditComment = () => {
    setEditComment(false);
    setSelectedComment(null);
  };

  // Toggle reaction

  const toggleReaction = () => {
    if (userReacted) {
      // setReaction((prev) => prev - 1);
      removeReaction();
      setUserReacted(false);
    } else {
      // setReaction((prev) => prev + 1);
      giveReaction();
      setUserReacted(true);
    }
  };

  //delete comment
  const handleCommentDelete = async (commentId: string) => {
    try {
      await deleteCookbookComment(commentId).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  // Reaction icon logic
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

  //handle share
  const handleShare = async () => {
    const shareData = {
      title: post?.title || "Check out this post!",
      text: `Take a look at this ${post?.post_type.toLowerCase()} post: ${
        post?.title || "Post"
      }!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Web Share failed:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Link Copied! 📋", {
          description: "The post link has been copied to your clipboard.",
        });
      } catch (err) {
        console.error("Failed to copy:", err);
        toast.error("Sharing Failed", {
          description: "Could not copy link to clipboard.",
        });
      }
    }
  };

  return (
    <>
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 
             absolute top-23 left-6 rounded-lg bg-amber-100/90 hover:bg-amber-200 
             px-3 py-2 shadow-sm transition-all duration-200 md:flex hidden cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Go Back</span>
      </button>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 space-y-6 mt-6">
        {/* Edit Modal */}
        {editOpen && (
          <EditPostModal
            post={post}
            open={editOpen}
            setOpen={() => setEditOpen(false)}
          />
        )}

        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex-shrink-0 text-white text-xs font-medium px-2 py-1 rounded-full ${
                typeStyles[post.post_type] || "bg-gray-500"
              }`}
            >
              {post.post_type}
            </div>
            <h1 className="text-2xl font-bold">{post.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Share button */}
            <button
              className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
              onClick={handleShare}
              title="Share this post"
            >
              <Share2 className="h-5 w-5" />
            </button>
            {/* Owner Dropdown */}
            {post.user.id === user?.id && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                  <DropdownMenuItem
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={handleEditOpen}
                  >
                    <Pencil className="h-4 w-4" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="flex items-center gap-2 text-red-600 cursor-pointer"
                    onClick={handleDelete}
                  >
                    <Trash className="h-4 w-4" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-700 text-base whitespace-pre-line">
          {post.content}
        </p>

        {/* Author & Meta */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage
                src={
                  post.user.profile_url
                    ? backendURL + post.user.profile_url
                    : ""
                }
                alt={post.user.name}
              />
              <AvatarFallback>
                {post.user.name?.charAt(0) || "?"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-800">{post.user.name}</p>
              <p className="text-xs text-gray-500">
                {format(new Date(post.created_at), "MMM d yyyy")}
              </p>
            </div>
          </div>

          {/* Reaction Button */}
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <button
                  onClick={toggleReaction}
                  disabled={!user}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full transition cursor-pointer ${
                    !user ? "opacity-60 cursor-not-allowed" : reactionBg
                  }`}
                >
                  <ReactionIcon
                    className={`w-5 h-5 ${
                      !user ? "text-gray-400" : reactionColor
                    }`}
                  />
                  <span
                    className={userReacted ? "font-medium" : "text-gray-500"}
                  >
                    {post?.reactions.length}
                  </span>
                </button>
              </span>
            </TooltipTrigger>

            {!user && (
              <TooltipContent>
                <p>Log in to react to this post</p>
              </TooltipContent>
            )}
          </Tooltip>
        </div>

        {/* Comments */}
        <div className="space-y-3 border-t border-gray-100 pt-4">
          <h3 className="text-lg font-medium">Comments</h3>

          {/* Existing comments */}
          {post.comments.length === 0 ? (
            <p className="text-gray-500">No comments yet.</p>
          ) : (
            post.comments.map((comment) => (
              // <div key={comment.id} className="flex items-start gap-3">
              //   <Avatar className="h-8 w-8">
              //     <AvatarImage
              //       src={
              //         comment.user.profile_url
              //           ? backendURL + comment.user.profile_url
              //           : ""
              //       }
              //       alt={comment.user.name}
              //     />
              //     <AvatarFallback>{comment.user.name?.charAt(0) || "?"}</AvatarFallback>
              //   </Avatar>
              //   <div>
              //     <p className="text-sm text-gray-700">{comment.comment}</p>
              //     <p className="text-xs text-gray-400">
              //       {format(new Date(comment.created_at), "MMM d yyyy")}
              //     </p>
              //   </div>
              // </div>
              <div
                key={comment.id}
                className="group relative flex items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-gray-50"
              >
                {/* Avatar */}
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarImage
                    src={
                      comment.user.profile_url
                        ? backendURL + comment.user.profile_url
                        : ""
                    }
                    alt={comment.user.name}
                  />
                  <AvatarFallback>
                    {comment.user.name?.charAt(0) || "?"}
                  </AvatarFallback>
                </Avatar>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {comment.user.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {format(new Date(comment.created_at), "MMM d yyyy")}
                      </p>
                    </div>

                    {/* Three-dot menu (visible on hover) */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {(comment.user.id === user?.id ||
                        post.user.id === user?.id) && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="w-32">
                            {comment.user.id === user?.id && (
                              <DropdownMenuItem
                                onClick={() => handleEditComment(comment)}
                                className="flex items-center gap-2 cursor-pointer"
                              >
                                <Pencil className="h-4 w-4" /> Edit
                              </DropdownMenuItem>
                            )}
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
                                    permanently delete this comment.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() =>
                                      handleCommentDelete(comment.id)
                                    }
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
                  </div>

                  {/* Comment text */}
                  <p className="text-sm text-gray-700 mt-1">
                    {comment.comment}
                  </p>
                </div>
              </div>
            ))
          )}

          {/* Add comment input */}
          <div className="mt-4 flex items-start gap-3">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                placeholder="Write a comment..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-food focus:border-food"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <span>
                    <Button
                      size="sm"
                      onClick={handleAddComment}
                      disabled={!comment.trim() || !user}
                      className={!user ? "opacity-60 cursor-not-allowed" : ""}
                    >
                      Post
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
          </div>
        </div>
      </div>
      {selectedComment && (
        <EditComment
          label={"cookbook"}
          open={editComment}
          setOpen={handleCloseEditComment}
          initialText={selectedComment.comment}
          commentId={selectedComment.id}
        />
      )}
    </>
  );
};

export default SinglePost;
