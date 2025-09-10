import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import Header from "../pages/Header";
import Product from "../pages/Product";
import Detail from "../pages/Detail";
import HomeEx6 from "../pages/HomeEx6";
import HomePage from "../pages/HomePage";

const routers = createBrowserRouter([
  {path: "/", element: <Home/>},
  {path: "/about", element: <About/>},
  {path: "/contact", element: <Contact/>},
  {path: "/login", element:<Login/>},
  {path: "/register", element:<Register/>},

  {path: "/header", element:<Header/>, 
    children:[
      { index: true, element: <HomeEx6 /> }, 
      {path: "home", element:<HomeEx6/> },
      {path: "product", element:<Product/>},
      {path: "detail", element:<Detail/>},
  ]},
  {path: "/homepage", element:<HomePage/>},
  {path: "*", element:<NotFound/>}
]);

export default routers