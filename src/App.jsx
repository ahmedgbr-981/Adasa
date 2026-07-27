import { useState, useEffect } from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home.jsx";
import Blog from "./components/Blog/Blog.jsx";
import About from "./components/About/About.jsx";
import Postdetailes from "./components/Postdetailes/Postdetailes.jsx";
import Notfound from "./components/Notfound/Notfound.jsx";

let router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "blog",
        children: [
          {
            index: true,
            element: <Blog />,
          },
          {
            path: ":slug",
            element: <Postdetailes />,
          },
        ],
      },

      { path: "about", element: <About /> },
      { path: "*", element: <Notfound /> },
    ],
  },
],{basename:'Adasa'});

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
