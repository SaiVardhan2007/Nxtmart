import { BrowserRouter, Route, Routes } from "react-router";

import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import Cart from "./components/Home/Cart";
import NotFound from "./components/NotFound";

import "./App.css";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
