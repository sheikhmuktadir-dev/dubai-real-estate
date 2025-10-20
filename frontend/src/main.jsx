import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PropertyProvider from "./context/PropertyContext";
import Home from "./Pages/Home";

const router = createBrowserRouter([{ path: "/", element: <Home /> }]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <PropertyProvider>
    <RouterProvider router={router} />
  </PropertyProvider>
);
