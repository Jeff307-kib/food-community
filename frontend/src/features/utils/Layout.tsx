import { Outlet } from "react-router-dom";
import HeaderNav from "./Header";
import Footer from "./Footer";
const Layout = () => {
  return (
    <>
      <HeaderNav />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
