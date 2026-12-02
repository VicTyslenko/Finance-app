import { useState } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router";
import { ToastContainer } from "react-toastify";

import { LoginPage } from "../pages/login-page/login-page";
import { SignUpPage } from "../pages/signup-page/signup-page";
import { Navbar } from "../widgets/navbar/navbar";

import { MainContent } from "./main-content";

const queryClient = new QueryClient();

const Dashboard = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Navbar />
      <MainContent />
    </div>
  );
};

const routes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
    </Routes>
  );
};

export const App = () => {
  // const [isLoggedIn] = useState(true);

  // if (isLoggedIn) return <LoginPage />;

  return (
    <QueryClientProvider client={queryClient}>
      {routes()}
      <ToastContainer />
    </QueryClientProvider>
  );
};
