import { Routes, Route, Navigate, Outlet } from "react-router";
import { ToastContainer } from "react-toastify";

import { useGetUser } from "../entities/users/hooks";
import { LoginPage } from "../pages/login-page/login-page";
import { SignUpPage } from "../pages/signup-page/signup-page";
import { Navbar } from "../widgets/navbar/navbar";

import { MainContent } from "./main-content";

const Dashboard = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Navbar />
      <MainContent />
    </div>
  );
};

const RequireAuth = () => {
  const { data: user, isLoading } = useGetUser();
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;
  if (isLoading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export const App = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/" element={<Dashboard />} />
        </Route>
      </Routes> 
      <ToastContainer position="bottom-right" />
    </>
  );
};
