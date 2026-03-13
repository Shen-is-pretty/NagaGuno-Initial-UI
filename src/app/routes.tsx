import { createBrowserRouter, Navigate } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { Marketplace } from "./pages/Marketplace";
import { SmartAgreement } from "./pages/SmartAgreement";
import { FarmerProduction } from "./pages/FarmerProduction";
import { OrderTracking } from "./pages/OrderTracking";
import { Profile } from "./pages/Profile";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoutes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    element: <ProtectedRoute><Layout /></ProtectedRoute>,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/marketplace",
        element: <Marketplace />,
      },
      {
        path: "/agreement/new",
        element: <SmartAgreement />,
      },
      {
        path: "/farmer/production",
        element: localStorage.getItem("userRole") === "farmer"
          ? <FarmerProduction />
          : <Navigate to="/dashboard" replace />,
      },
      {
        path: "/orders",
        element: <OrderTracking />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
]);