import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "@/features/utils/ProtectedRoute";
import Layout from "@/features/utils/Layout";
import LoadingScreen from "@/features/utils/LoadingScreen";
import Home from "@/pages/Home";
import Profile from "@/pages/Profile";
import Recipes from "@/pages/Recipes";
import SingleRecipe from "@/pages/SingleRecipe";
import CommunityCookbook from "@/pages/CommunityCookbook";
import SinglePost from "@/pages/SinglePost";
import CulinaryResource from "@/pages/CulinaryResource";
import SingleCulinaryResource from "@/pages/SingleCulinaryResource";
import EducationalResource from "@/pages/EducationalResource";
import AboutUs from "@/pages/AboutUs";
import ContactUs from "@/pages/ContactUs";
import CookiePolicy from "@/pages/CookiePolicy";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import { useCheckSessionQuery } from "@/api/apiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/features/user/authSlice";
import { useEffect, useState } from "react";


function App() {
  const dispatch = useDispatch();

  const { data: sessionData, isSuccess, isLoading } = useCheckSessionQuery();

  const [isAuthReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (isSuccess && sessionData?.data) {
      dispatch(setCredentials(sessionData.data));
      console.log("Check session called!");
    }

    if (isSuccess || !isLoading) {
      setAuthReady(true);
    }
  }, [sessionData, dispatch, isSuccess, isLoading]);

  if (isLoading || !isAuthReady) {
    return <LoadingScreen />;
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="recipes" element={<Recipes />}/>
        <Route path="recipes/:recipeId" element={<SingleRecipe />} />
        <Route path="cookbook" element={<CommunityCookbook />} />
        <Route path="cookbook/:postId" element={<SinglePost />} />
        <Route path="culinaryResource" element={<CulinaryResource />}/>
        <Route path="educationalResource" element={<EducationalResource />}/>
        <Route path="culinaryResource/:resourceId" element={<SingleCulinaryResource />}/>
        <Route path="aboutUs" element={<AboutUs />}/>
        <Route path="contactUs" element={<ContactUs />}/>
        <Route path="cookiePolicy" element={<CookiePolicy />}/>
        <Route path="privacyPolicy" element={<PrivacyPolicy />}/>
        <Route path="termsOfService" element={<TermsOfService />}/>

        <Route element={<ProtectedRoute />}>
          <Route path=":userId" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
