import { Outlet } from "react-router-dom";
import HeaderNav from "./Header";
const Layout = () => {
  return (
    <>
      <HeaderNav />
      <Outlet />
    </>
  );
};

export default Layout;
