import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { Users } from "lucide-react";

import RecipeCard from "@/features/recipes/RecipeCard";
import PostCard from "@/features/cookbook/PostCard";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
  useGetRecipesQuery,
  useGetCookbookPostsQuery,
  useGetTagsQuery,
  useGetUserCountQuery,
} from "@/api/apiSlice";

import AcceptCookieModal from "@/features/utils/AcceptCookieModal";
import type { Recipe } from "@/types/recipes";
import type { Tag } from "@/types/recipes";
import type { Cookbook } from "@/types/cookbook";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  // Data queries
  const {
    data: recipesData,
    isLoading: recipesLoading,
    isError: recipesError,
  } = useGetRecipesQuery();
  const { data: postsData, isLoading: postsLoading } =
    useGetCookbookPostsQuery();
  const { data: tagsData } = useGetTagsQuery();
  const { data: userCount } = useGetUserCountQuery();
  // console.log("User Count", userCount?.data);

  //recipes
  const recipes = useMemo(() => recipesData?.data ?? [], [recipesData?.data]);

  const topRatedRecipes = useMemo(() => {
    return [...recipes]
      .sort((a, b) => Number(b.avgRating) - Number(a.avgRating))
      .slice(0, 3);
  }, [recipes]);

  const mostSavedRecipes = useMemo(() => {
    return [...recipes]
      .sort((a, b) => b.favoritesCount - a.favoritesCount)
      .slice(0, 3);
  }, [recipes]);

  const trendingRecipes = useMemo(() => {
    return [...recipes]
      .sort((a, b) => {
        const scoreA =
          Number(a.avgRating) * 0.6 +
          a.favoritesCount * 0.3 +
          (new Date(a.created_at).getTime() / 1e12) * 0.1;
        const scoreB =
          Number(b.avgRating) * 0.6 +
          b.favoritesCount * 0.3 +
          (new Date(b.created_at).getTime() / 1e12) * 0.1;
        return scoreB - scoreA;
      })
      .slice(0, 3);
  }, [recipes]);

  const posts = useMemo(() => postsData?.data ?? [], [postsData?.data]);
  const tags = tagsData?.data ?? [];

  // Latest community posts
  const latestPosts = useMemo(() => (posts ? posts.slice(0, 6) : []), [posts]);

  const onTagClick = (tagName: string) => {
    navigate(`/recipes?tag=${encodeURIComponent(tagName)}`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-10 space-y-12">
      {/* Cookie modal (keeps its own state internally) */}
      <AcceptCookieModal />

      {/* HERO */}
      <section className="relative h-80 rounded-3xl bg-gradient-to-r from-food/80 to-food/60">
        <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-center gap-8 px-6">
          <div className="relative max-w-2xl text-center md:text-left">
            {/* Gradient overlay (visible only on small screens) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent md:hidden pointer-events-none" />

            <h1
              className="relative text-4xl md:text-5xl font-extrabold text-white leading-tight 
               drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
            >
              FoodFusion — share, discover and celebrate food together
            </h1>

            <p className="relative mt-3 text-white/90 max-w-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              A friendly community of home cooks and food lovers sharing
              recipes, tips and stories. Explore thousands of recipes or share
              your own.
            </p>
          </div>

          <div className="w-full max-w-md">
            <Card className="p-4 bg-white/95 shadow-lg backdrop-blur-md">
              <CardContent className="flex items-center justify-around gap-4">
                {[
                  {
                    icon: <Users className="w-6 h-6 text-food" />,
                    label: "Members",
                    count: userCount?.data ?? 0,
                  },
                  { icon: "🍲", label: "Recipes", count: recipes.length },
                  { icon: "🧑‍🍳", label: "Posts", count: posts.length },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    <div className="flex items-center gap-1 text-xl text-food">
                      {stat.icon}
                    </div>
                    <p className="text-2xl font-bold text-gray-800">
                      <CountUp end={stat.count} duration={2} separator="," />
                    </p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TOP RATED RECIPES */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Top Rated Recipes</h2>
          <Link
            to="/recipes"
            className="text-food font-medium hover:underline cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Browse all
          </Link>
        </div>

        {recipesLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : recipesError || topRatedRecipes.length === 0 ? (
          <p className="text-gray-500">No top rated recipes yet.</p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {topRatedRecipes.map((r: Recipe) => (
                <RecipeCard key={r.id} recipe={r} user={user!} />
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* MINI CTA / ABOUT */}
      <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">Join the FoodFusion community</h3>
          <p className="text-gray-600 mt-1 max-w-xl">
            Share your favourite recipes, learn new techniques and celebrate
            food with people who love it as much as you do.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/recipes"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Button className="bg-food text-white hover:bg-food/90 transform transition-transform duration-200 hover:scale-105 shadow-sm hover:shadow-md cursor-pointer">
              Share a recipe
            </Button>
          </Link>
          <Link
            to="/cookbook"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Button
              variant="outline"
              className="transform transition-transform duration-200 hover:scale-105 hover:shadow-md cursor-pointer"
            >
              Join the discussion
            </Button>
          </Link>
        </div>
      </section>

      {/* MOST SAVED RECIPES */}
      <section className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Most Saved Recipes</h2>
          <Link
            to="/recipes"
            className="text-food font-medium hover:underline cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Browse all
          </Link>
        </div>

        {recipesLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : recipesError || mostSavedRecipes.length === 0 ? (
          <p className="text-gray-500">No most saved recipes yet.</p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {mostSavedRecipes.map((r: Recipe) => (
                <RecipeCard key={r.id} recipe={r} user={user!} />
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* TRENDING RECIPES */}
      <section className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Trending Recipes</h2>
          <Link
            to="/recipes"
            className="text-food font-medium hover:underline cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Browse all
          </Link>
        </div>

        {recipesLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : recipesError || trendingRecipes.length === 0 ? (
          <p className="text-gray-500">No trending recipes yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {trendingRecipes.map((r: Recipe) => (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <RecipeCard key={r.id} recipe={r} user={user!} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* COMMUNITY HIGHLIGHTS */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Community highlights</h2>
          <Link
            to="/cookbook"
            className="text-food font-medium hover:underline cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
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
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((p: Cookbook) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {/* POPULAR TAGS */}
      <section>
        {tags.length === 0 ? (
          <p className="text-gray-500">No tags yet.</p>
        ) : (
          <div className="overflow-hidden relative group">
            <div
              className="flex gap-4 animate-marquee whitespace-nowrap will-change-transform"
              style={{ animationPlayState: "running" }}
            >
              {tags.concat(tags).map((t: Tag, idx: number) => (
                <button
                  key={idx}
                  onClick={() => {
                    onTagClick(t.name);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-food/10 to-food/20 text-food font-semibold text-sm hover:scale-125 hover:shadow-md hover:from-food/20 hover:to-food/40 transition-all duration-300"
                  title={`Search recipes tagged: ${t.name}`}
                >
                  #{t.name} {["🍳", "🍰", "🥗", "🍝", "🍣"][idx % 5]}
                </button>
              ))}
            </div>

            <style>
              {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
          .group:hover .animate-marquee {
            animation-play-state: paused;
          }
        `}
            </style>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
