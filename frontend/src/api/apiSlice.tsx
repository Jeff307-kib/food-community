import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type {
  AuthenticationResponse,
  UserMutationResponse,
  LoginUser,
  GetUserCountResponse,
} from "@/types/users.d";

import type {
  RecipeMutationResponse,
  GetTagsResponse,
  GetCuisinesResponse,
  GetRecipesResponse,
  GetRecipeByIdResponse,
  AddRating,
  AddComment,
  SetFavorite,
} from "@/types/recipes.d";

import type {
  GetCookbookResponse,
  CookbookMutationResponse,
  GetCookbookByIdResponse,
  GetResourceResponse,
  GetResourceById,
  GetCookbookCommentResponse,
} from "@/types/cookbook";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost/foodFusionCommunity/backend/public",
    credentials: "include",
  }),
  tagTypes: ["User", "Recipe", "Cookbook", "Resource"],

  endpoints: (builder) => ({
    /* --------------- Users Endpoint ------------------------*/
    checkSession: builder.query<AuthenticationResponse, void>({
      query: () => "checkSession.php",
      providesTags: ["User"],
    }),
    registerUser: builder.mutation<AuthenticationResponse, FormData>({
      query: (formData) => ({
        url: "register.php",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),
    loginUser: builder.mutation<AuthenticationResponse, LoginUser>({
      query: (formData) => ({
        url: "login.php",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),
    logoutUser: builder.mutation<UserMutationResponse, void>({
      query: () => ({
        url: "logout.php",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
    updateProfile: builder.mutation<AuthenticationResponse, FormData>({
      query: (user) => ({
        url: "updateProfile.php",
        method: "POST",
        body: user,
      }),
      invalidatesTags: ["User", "Recipe"],
    }),
    changePassword: builder.mutation<UserMutationResponse, FormData>({
      query: (formData) => ({
        url: 'changePassword.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['User'],
    }),
    getUserCount: builder.query<GetUserCountResponse, void>({
      query: () => 'getUserCount.php',
      providesTags: ['User'],
    }),

    /* --------------- Recipes Endpoint ------------------------*/
    getTags: builder.query<GetTagsResponse, void>({
      query: () => "getTags.php",
    }),
    getCuisines: builder.query<GetCuisinesResponse, void>({
      query: () => "getCuisines.php",
    }),
    addRecipe: builder.mutation<RecipeMutationResponse, FormData>({
      query: (formData) => ({
        url: "addRecipe.php",
        method: "post",
        body: formData,
      }),
      invalidatesTags: ["Recipe"],
    }),
    getRecipes: builder.query<GetRecipesResponse, void>({
      query: () => "getRecipes.php",
      providesTags: ["Recipe"],
    }),
    editRecipe: builder.mutation<RecipeMutationResponse, FormData>({
      query: (formData) => ({
        url: "updateRecipe.php",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Recipe"],
    }),
    deleteRecipe: builder.mutation<RecipeMutationResponse, string>({
      query: (recipeId) => ({
        url: "deleteRecipe.php",
        method: "POST",
        body: { recipeId },
      }),
      invalidatesTags: ["Recipe"],
    }),
    getRecipeById: builder.query<GetRecipeByIdResponse, string>({
      query: (recipeId) => `getRecipeById.php?recipeId=${recipeId}`,
      providesTags: ["Recipe"],
    }),
    getSavedRecipes: builder.query<GetRecipesResponse, string>({
      query: (userId) => `getSavedRecipes.php?userId=${userId}`,
      providesTags: ["Recipe"],
    }),
    /* --------------- Rating Endpoint ------------------------*/
    addRating: builder.mutation<RecipeMutationResponse, AddRating>({
      query: (rating) => ({
        url: "addRating.php",
        method: "POST",
        body: rating,
      }),
      invalidatesTags: ["Recipe"],
    }),
    /* --------------- Comment Endpoint ------------------------*/
    addComment: builder.mutation<RecipeMutationResponse, AddComment>({
      query: (comment) => ({
        url: "addComment.php",
        method: "POST",
        body: comment,
      }),
      invalidatesTags: ["Recipe"],
    }),
    editComment: builder.mutation<RecipeMutationResponse, FormData>({
      query: (formData) => ({
        url: 'editComment.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ["Recipe"],
    }),
    deleteComment: builder.mutation({
      query: (commentId) => ({
        url: 'deleteComment.php',
        method: 'POST',
        body: commentId,
      }),
      invalidatesTags: ['Recipe'],
    }),
    /* --------------- Set and Unset Favorite Endpoint ------------------------*/
    setFavorite: builder.mutation<RecipeMutationResponse, SetFavorite>({
      query: (favorite) => ({
        url: "setFavorite.php",
        method: "POST",
        body: favorite,
      }),
      invalidatesTags: ["Recipe"],
    }),
    unSetFavorite: builder.mutation<RecipeMutationResponse, SetFavorite>({
      query: (favorite) => ({
        url: "unSetFavorite.php",
        method: "POST",
        body: favorite,
      }),
      invalidatesTags: ["Recipe"],
    }),

    /* --------------- Cookbook Endpoint ------------------------*/
    getCookbookPosts: builder.query<GetCookbookResponse, void>({
      query: () => "getCookbookPosts.php",
      providesTags: ["Cookbook"],
    }),
    addCookbookPost: builder.mutation<CookbookMutationResponse, FormData>({
      query: (post) => ({
        url: "addCookbookPost.php",
        method: "POST",
        body: post,
      }),
      invalidatesTags: ['Cookbook'],
    }),
    editCookbookPost: builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'updateCookbookPost.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Cookbook'],
    }),
    deleteCookbookPost: builder.mutation<CookbookMutationResponse, string>({
      query: (postId) => ({
        url: 'deleteCookbookPost.php',
        method: 'POST',
        body: { postId },
      }),
      invalidatesTags: ["Cookbook"],
    }),
    getCookbookPostById: builder.query<GetCookbookByIdResponse, string>({
      query: (postId) => `getCookbookPostById.php?postId=${postId}`,
      providesTags: ['Cookbook'],
    }),
    addCookbookComment: builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'addCookbookComment.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ["Cookbook"],
    }),
    getCookbookComments: builder.query<GetCookbookCommentResponse, string>({
      query: (postId) => `getCookbookComments.php?postId=${postId}` ,
      providesTags: ["Cookbook"],
    }),
    editCookbookComment: builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'editCookbookComment.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ["Cookbook"],
    }),
    deleteCookbookComment: builder.mutation<CookbookMutationResponse, string>({
      query: (commentId) => ({
        url: 'deleteCookbookComment.php',
        method: 'POST',
        body: {commentId},
      }),
      invalidatesTags: ['Cookbook'],
    }),
    giveReaction:builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'giveReaction.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Cookbook'],
    }),
    removeReaction:builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'removeReaction.php',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Cookbook'],
    }),

    /* --------------- Resources Endpoint ------------------------*/
    getCulinaryResources: builder.query<GetResourceResponse, void>({
      query: () => 'getCulinaryResources.php',
      providesTags: ["Resource"],
    }),
    getCulinaryResourceById: builder.query<GetResourceById, string>({
      query: (resourceId) => `getCulinaryResourceById.php?resourceId=${resourceId}`,
      providesTags: ["Resource"],
    }),
    getEducationalResources: builder.query<GetResourceResponse, void>({
      query: () => 'getEducationalResources.php',
      providesTags: ["Resource"],
    }),

    /* --------------- Resources Endpoint ------------------------*/
    addMessage: builder.mutation<CookbookMutationResponse, FormData>({
      query: (formData) => ({
        url: 'addMessage.php',
        method: 'POST',
        body: formData,
      }),
    }),
  }),
});

export const {
  useCheckSessionQuery,
  useRegisterUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useGetUserCountQuery,
  useGetTagsQuery,
  useGetCuisinesQuery,
  useAddRecipeMutation,
  useGetRecipesQuery,
  useEditRecipeMutation,
  useDeleteRecipeMutation,
  useGetRecipeByIdQuery,
  useGetSavedRecipesQuery,
  useAddRatingMutation,
  useAddCommentMutation,
  useEditCommentMutation,
  useDeleteCommentMutation,
  useSetFavoriteMutation,
  useUnSetFavoriteMutation,

  useGetCookbookPostsQuery,
  useAddCookbookPostMutation,
  useEditCookbookPostMutation,
  useDeleteCookbookPostMutation,
  useGetCookbookPostByIdQuery,
  useAddCookbookCommentMutation,
  useGetCookbookCommentsQuery,
  useEditCookbookCommentMutation,
  useDeleteCookbookCommentMutation,
  useGiveReactionMutation,
  useRemoveReactionMutation,

  useGetCulinaryResourcesQuery,
  useGetCulinaryResourceByIdQuery,
  useGetEducationalResourcesQuery,

  useAddMessageMutation,
} = apiSlice;
