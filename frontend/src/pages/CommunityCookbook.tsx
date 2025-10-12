import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import AddPostModal from "@/features/cookbook/AddPostModal";
import { useState } from "react";
import { useGetCookbookPostsQuery } from "@/api/apiSlice";
import PostCard from "@/features/cookbook/PostCard";
import type { Cookbook } from "@/types/cookbook";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

const CommunityCookbook = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  //handle get posts
  const { data: posts, isLoading, isError, error } = useGetCookbookPostsQuery();

  const renderPosts = (
    posts: Cookbook[] | [] | undefined,
    isLoading: boolean,
    isError: boolean,
    error: unknown
  ) => {
    if (isLoading) {
      return Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx}>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-56 relative p-4">
            {/* Type Badge */}
            <div className="absolute top-0 right-0 bg-gray-300 text-white text-xs font-medium px-2 py-1 rounded-bl-lg">
              <Skeleton className="w-12 h-4" />
            </div>

            <div className="flex flex-col justify-between h-full space-y-2">
              {/* Title */}
              <Skeleton className="h-6 w-3/4 rounded-md" />

              {/* Content */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-5/6 rounded-md" />
                <Skeleton className="h-4 w-2/3 rounded-md" />
              </div>

              {/* Author & Meta */}
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-20 rounded-md" />
                    <Skeleton className="h-3 w-16 rounded-md" />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-3">
                  <Skeleton className="h-4 w-10 rounded-md" />
                  <Skeleton className="h-4 w-10 rounded-md" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ));
    }

    if (isError) {
      console.error(error);
      return <p>Something went wrong. Please Refresh the Page!</p>;
    }

    if (filteredPosts.length === 0) {
      return <p>No Posts Yet!</p>;
    }

    return posts?.map((post) => <PostCard key={post.id} post={post} />);
  };

  //handle add post
  const [postOpen, setPostOpen] = useState(false);

  const handlePost = () => {
    setPostOpen(!postOpen);
    console.log("Clicked");
  };

  //handle search post
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    if (!posts?.data) return [];
    return posts.data.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 space-y-8">
      <AddPostModal open={postOpen} setOpen={handlePost} />
      {/* Banner */}
      <div className="h-48 w-full bg-food rounded-3xl flex items-center justify-center text-white shadow-md">
        <h1 className="text-3xl font-extrabold">Community Cookbook</h1>
      </div>

      {/* Actions: Search + Add Post */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Input
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 border border-gray-300 shadow-sm rounded-lg focus:border-food focus:ring-2 focus:ring-food/50"
        />
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Button
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={handlePost}
                  disabled={!user}
                >
                  <Plus className="w-4 h-4" />
                  Add Post
                </Button>
              </span>
            </TooltipTrigger>

            <TooltipContent>
              {!user
                ? "You need to log in to create a post."
                : "Click to share your thoughts!"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="tip">Tips</TabsTrigger>
          <TabsTrigger value="experience">Experiences</TabsTrigger>
          <TabsTrigger value="question">Questions</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {renderPosts(filteredPosts, isLoading, isError, error)}
          </div>
        </TabsContent>

        <TabsContent value="tip">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {renderPosts(
              filteredPosts.filter((p) => p.post_type === "Tip") ?? [],
              isLoading,
              isError,
              error
            )}
          </div>
        </TabsContent>

        <TabsContent value="experience">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {renderPosts(
              filteredPosts.filter((p) => p.post_type === "Experience") ?? [],
              isLoading,
              isError,
              error
            )}
          </div>
        </TabsContent>

        <TabsContent value="question">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {renderPosts(
              filteredPosts.filter((p) => p.post_type === "Question") ?? [],
              isLoading,
              isError,
              error
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityCookbook;
