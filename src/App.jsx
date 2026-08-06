import { useState } from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Profile from "./components/Profile/Profile";
import NotFound from "./components/NotFound/NotFound";
import { HeroUIProvider } from "@heroui/react";
import { UserContextProvider } from "./context/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import AuthLayout from "./Components/Layout/AuthLayout";
import PostDetails from "./pages/postDetails";

function App() {
  let routes = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          ),
        },{
          path: "postDetails/:id",
          element: (  
              <PostDetails/>
          ),
        },
        { path: "*", element: <NotFound /> },
      ],
    },
    {
      path: "",
      element: <AuthLayout />,
      children: [
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ],
    },
  ]);
  return (
    <>
      <UserContextProvider>
        <HeroUIProvider>
          <RouterProvider router={routes} />
        </HeroUIProvider>
      </UserContextProvider>
    </>
  );
}

export default App;
