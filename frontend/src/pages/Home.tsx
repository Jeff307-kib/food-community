// src/pages/Home.tsx
import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import { Search as SearchIcon, Heart, FileText, Users } from "lucide-react";

import RecipeCard from "@/features/recipes/RecipeCard";
import PostCard from "@/features/cookbook/PostCard";

import {
  useGetRecipesQuery,
  useGetCookbookPostsQuery,
  useGetTagsQuery,
} from "@/api/apiSlice";

import AcceptCookieModal from "@/features/utils/AcceptCookieModal";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  // Hero search
  const [q, setQ] = useState("");

  // Data queries
  const {
    data: recipesData,
    isLoading: recipesLoading,
    isError: recipesError,
  } = useGetRecipesQuery();
  const { data: postsData, isLoading: postsLoading } = useGetCookbookPostsQuery();
  const { data: tagsData } = useGetTagsQuery();

  // Collections safely
  const recipes = recipesData?.data ?? [];
  const posts = postsData?.data ?? [];
  const tags = tagsData?.data ?? [];

  // Featured recipes: sort by avgRating fallback to created_at, then take 8
  const featuredRecipes = useMemo(() => {
    return [...recipes]
      .sort((a, b) => {
        const ra = Number(a.avgRating) || 0;
        const rb = Number(b.avgRating) || 0;
        if (rb !== ra) return rb - ra;
        // fallback to created_at if available
        return new Date(b.created_at || "").getTime() - new Date(a.created_at || "").getTime();
      })
      .slice(0, 8);
  }, [recipes]);

  // Latest community posts
  const latestPosts = useMemo(() => (posts ? posts.slice(0, 6) : []), [posts]);

  // Handlers
  const onSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!q.trim()) return navigate("/recipes");
    navigate(`/recipes?q=${encodeURIComponent(q.trim())}`);
  };

  const onTagClick = (tagName: string) => {
    navigate(`/recipes?tag=${encodeURIComponent(tagName)}`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-10 space-y-12">
      {/* Cookie modal (keeps its own state internally) */}
      <AcceptCookieModal />

      {/* HERO */}
      <section className="relative h-80 rounded-3xl overflow-hidden bg-gradient-to-r from-food/80 to-food/60">
        {/* Background image (banner) */}
        <img
          src="/images/homeBanner.png"
          alt="FoodFusion banner"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />

        <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-center gap-8 px-6">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              FoodFusion — share, discover and celebrate food together
            </h1>
            <p className="mt-3 text-white/90 max-w-xl">
              A friendly community of home cooks and food lovers sharing recipes,
              tips and stories. Explore thousands of recipes or share your own.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
              <form onSubmit={onSearchSubmit} className="flex w-full sm:w-auto gap-2">
                <Input
                  placeholder="Search recipes, e.g. carbonara..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="min-w-[240px] bg-white/95"
                  aria-label="Search recipes"
                />
                <Button
                  type="submit"
                  className="bg-white text-food hover:opacity-90"
                  aria-label="Search"
                >
                  <SearchIcon className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </form>

              <Link to="/recipes">
                <Button className="bg-food text-white hover:bg-food/90">
                  Share your recipe
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick stats card */}
          <div className="w-full max-w-md">
            <Card className="p-4 bg-white/95">
              <CardContent className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Featured</p>
                  <p className="text-lg font-semibold">{recipes.length} recipes</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Community</p>
                  <p className="text-lg font-semibold">{posts.length} posts</p>
                </div>
                <div className="flex-1 hidden sm:flex items-center justify-center">
                  <Users className="w-6 h-6 text-food" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURED RECIPES */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Featured recipes</h2>
          <div className="flex items-center gap-3">
            <Link to="/recipes" className="text-food font-medium hover:underline cursor-pointer">
              Browse all
            </Link>
          </div>
        </div>

        {recipesLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : recipesError || featuredRecipes.length === 0 ? (
          <p className="text-gray-500">No featured recipes yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredRecipes.map((r: any) => (
              <RecipeCard key={r.id} recipe={r} user={user} />
            ))}
          </div>
        )}
      </section>

      {/* COMMUNITY HIGHLIGHTS */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Community highlights</h2>
          <Link to="/cookbook" className="text-food font-medium hover:underline cursor-pointer">
            See more
          </Link>
        </div>

        {postsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="h-56 p-4">
                <Skeleton className="h-6 w-3/4 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </Card>
            ))}
          </div>
        ) : latestPosts.length === 0 ? (
          <p className="text-gray-500">No recent community posts.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((p: any) => (
              // If you have PostCard component, use it, otherwise render simple card
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </section>

      {/* POPULAR TAGS */}
      <section>
        <h3 className="text-xl font-semibold mb-3">Popular tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags.length === 0 ? (
            <p className="text-gray-500">No tags yet.</p>
          ) : (
            tags.slice(0, 12).map((t: any) => (
              <button
                key={t.id}
                onClick={() => onTagClick(t.name)}
                className="px-3 py-1 rounded-full bg-gray-100 hover:bg-food/10 text-sm text-gray-700 hover:text-food transition"
                title={`Search recipes tagged: ${t.name}`}
              >
                #{t.name}
              </button>
            ))
          )}
        </div>
      </section>

      {/* MINI CTA / ABOUT */}
      <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">Join the FoodFusion community</h3>
          <p className="text-gray-600 mt-1 max-w-xl">
            Share your favourite recipes, learn new techniques and celebrate food
            with people who love it as much as you do.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/recipes">
            <Button className="bg-food text-white hover:bg-food/90">Share a recipe</Button>
          </Link>
          <Link to="/cookbook">
            <Button variant="outline">Join the discussion</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
