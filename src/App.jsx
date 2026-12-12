import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import NotFound from "./Components/NotFound/NotFound";
import { HeroUIProvider } from "@heroui/react";
import { UserContextProvider } from "./context/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import AuthLayout from "./Components/Layout/AuthLayout";
import PostDetails from "./pages/postDetails";
import Profile from "./Components/Profile/Profile";
import { UserDataContextprovider } from "./context/UserDataContext";
import { QueryClient,QueryClientProvider} from '@tanstack/react-query'
function App() {
const query = new QueryClient();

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
             <Profile/>
            </ProtectedRoute>
          ),
        },{
          path: "postDetails/:id",
          element: (  
            <ProtectedRoute>
              <PostDetails />
            </ProtectedRoute>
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
       <UserDataContextprovider>
        <HeroUIProvider>
         <QueryClientProvider client={query}>
           <RouterProvider router={routes} />
          </QueryClientProvider>
        </HeroUIProvider>
       </UserDataContextprovider>
      </UserContextProvider>
    </>
  );
}

export default App;
