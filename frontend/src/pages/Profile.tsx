import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StarIcon } from "lucide-react";
import RecipeCard from "@/features/recipes/RecipeCard";
import AddRecipeModal from "@/features/recipes/RecipeModal";
import EditProfileModal from "@/features/user/EditProfileModal";
import { useState } from "react";
import { useGetRecipesQuery } from "@/api/apiSlice";
import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useLogout } from "@/hooks/useLogout";
import ChangePasswordModal from "@/features/utils/ChangePasswordModal";

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const backendURL = "http://localhost/foodFusionCommunity/backend/public/";

  const {
    data: recipes,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetRecipesQuery();

  const usersRecipe =
    recipes?.data.filter((recipe) => recipe.user.id === user?.id) ?? [];

  let content;
  if (isLoading) {
    content = <p>Loading...</p>;
  } else if (isSuccess) {
    content = usersRecipe.map((recipe) => {
      return user && <RecipeCard key={recipe.id} recipe={recipe} user={user} />;
    });
  } else if (isError) {
    console.error(error);
    content = <p>Something went wrong. Please refresh the page!</p>;
  }

  //handle add recipe
  const [isAddOpen, setIsOpen] = useState(false);

  const handleAddRecipe = () => {
    setIsOpen(!isAddOpen);
  };

  //handle edit profile
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleEditProfile = () => {
    setIsEditOpen(!isEditOpen);
  };

  //handle log out
  const logoutHook = useLogout();

  //saved recipes
  const savedRecipes = recipes?.data.filter((recipe) =>
    recipe.favorites.some((r) => r.user_id == user?.id)
  );
  console.log("Test save", savedRecipes);

  const savedContents = savedRecipes?.map((recipe) => {
    return user && <RecipeCard key={recipe.id} recipe={recipe} user={user} />;
  });

  //handle password change
  const [passwordOpen, setPasswordOpen] = useState(false);

  const handleChangePassword = () => {
    setIsEditOpen(!isEditOpen);
    setPasswordOpen(!passwordOpen);
  }

  if (user === null) {
    navigate("/");
    return null;
  }
  return (
    <div className="p-4 md:p-8">
      <AddRecipeModal open={isAddOpen} setOpen={handleAddRecipe} />
      <EditProfileModal
        user={user}
        open={isEditOpen}
        setOpen={handleEditProfile}
        changePassword={handleChangePassword}
      />
      <ChangePasswordModal open={passwordOpen} setOpen={handleChangePassword}/>

      {/* Profile Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        {/* Profile Avatar */}
        <div className="flex justify-center lg:justify-start">
          <Avatar className="bg-food rounded-2xl h-40 w-40 sm:h-56 sm:w-56 lg:h-72 lg:w-72 shadow-md border-2 border-black">
            <AvatarImage
              src={`${backendURL}${user.profile_url}`}
              alt={user?.name || "User"}
              className="object-cover" // keep it looking neat
            />
            <AvatarFallback className="text-white text-9xl font-bold bg-food">
              {user?.name?.slice(0, 2).toUpperCase() || "?"}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Profile Info */}
        <div className="flex flex-col space-y-4 flex-1">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {user?.name}
            <small className="block text-sm text-gray-500">{user?.email}</small>
          </h3>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            {user?.bio}
          </p>

          {/* Ratings */}
          <div className="flex items-center space-x-1 text-gray-700">
            <p className="font-medium">4.3</p>
            {[...Array(4)].map((_, i) => (
              <StarIcon
                key={i}
                className="w-5 h-5 fill-amber-400 text-amber-400"
              />
            ))}
          </div>

          <p className="text-sm sm:text-base font-medium text-gray-700">
            Total Recipes: {usersRecipe.length}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-row lg:flex-col gap-3 items-center">
          <Button
            className="bg-transparent border-2 border-food text-food hover:bg-food hover:text-white hover:border-2 hover:border-black transition-all rounded-xl w-24 cursor-pointer"
            onClick={handleEditProfile}
          >
            Edit Profile
          </Button>
          <Button
            className="bg-food hover:bg-food/90 text-white rounded-xl w-24 border-2 border-black cursor-pointer"
            onClick={logoutHook}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="yourRecipe" className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-3xl sm:text-4xl font-bold text-food">
            Recipe Cards
          </h3>

          {/* Button + Tabs List Wrapper */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Button
              className="bg-food hover:bg-food/90 text-white rounded-xl px-5 py-2 w-full sm:w-auto border-2 border-black cursor-pointer"
              onClick={handleAddRecipe}
            >
              + Post New Recipe
            </Button>

            <TabsList className="flex gap-2 bg-gray-50 rounded-lg p-1 border-2 border-black">
              <TabsTrigger
                value="yourRecipe"
                className="data-[state=active]:bg-food data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black px-4 py-2 rounded-md cursor-pointer"
              >
                Your Recipes
              </TabsTrigger>
              <TabsTrigger
                value="savedRecipe"
                className="data-[state=active]:bg-food data-[state=active]:text-white data-[state=active]:border-2 data-[state=active]:border-black px-4 py-2 rounded-md cursor-pointer"
              >
                Saved Recipes
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="yourRecipe" className="mt-6 text-gray-700">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {content}
          </div>
        </TabsContent>

        <TabsContent value="savedRecipe" className="mt-6 text-gray-700">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {savedContents}
            {/* <p>Your Saved Recipes</p> */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;
