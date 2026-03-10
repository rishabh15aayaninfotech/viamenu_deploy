import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Contacts from "./pages/Contacts/Contacts";
import Leads from "./pages/Leads/Leads";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ChangePassword from "./pages/ChangePassword/ChangePassword";
import MyProfile from "./pages/MyProfile/MyProfile";
import RestaurantType from "./pages/RestaurantType/RestaurantType";
import ServiceType from "./pages/ServiceType/ServiceType";
import BusinessType from "./pages/BusinessType/BusinessType";
import Cuisine from "./pages/FoodType/Cuisine/Cuisine";
import DishType from "./pages/FoodType/DishType/DishType";
import DietType from "./pages/FoodType/DietType/DietType";
import AllRestaurants from "./pages/AllRestaurants/AllRestaurants";
import Tags from "./pages/Tags/Tags";
import RestaurantDetails from "./pages/AllRestaurants/RestaurantDetails";



export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* PROTECTED */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/restaurant/restaurants-list" element={<AllRestaurants />} />
            <Route path="/restaurants/restaurant-details/:id" element={<RestaurantDetails />} />
            <Route path="/restaurant/types" element={<RestaurantType />} />
            <Route path="/restaurant/service-type" element={<ServiceType />} />
            <Route path="/restaurant/business-type" element={<BusinessType />} />
            <Route path="/restaurant/food-type/cuisine" element={<Cuisine />} />
            <Route path="/restaurant/food-type/dish-type" element={<DishType />} />
            <Route path="/restaurant/food-type/diet-type" element={<DietType />} />
            <Route path="/tags" element={<Tags />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
