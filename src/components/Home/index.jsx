import Header from "./Header";
import ProductPage from "./Products";
import Cookies from "js-cookie";
import { Navigate, Link } from "react-router";
const Home = () => {
  const jwtToken = Cookies.get("jwt_token");
  if (jwtToken === undefined) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Header />
      <ProductPage />
    </>
  );
};
export default Home;
