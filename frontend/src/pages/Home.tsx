import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import AcceptCookieModal from "@/features/utils/AcceptCookieModal";

const Home = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  console.log("Home user", user);
  return (
    <div>
      Welcome Home
      <AcceptCookieModal />
    </div>
  );
};

export default Home;
