import CreateProduct from "../components/CreateProduct";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import Product from "../pages/Product";

export const routesConfig = [
  {
    path: "/",
    children: [
      { index: true, element: <Home /> },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "products",
        element: <Product />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
         path:"create-product",
         element: <CreateProduct/>
      }
    ],
  },
];
