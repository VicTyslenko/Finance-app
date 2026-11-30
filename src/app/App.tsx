import { useState } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

import { LoginPage } from "../pages/login-page/login-page";
import { Navbar } from "../widgets/navbar/navbar";

import { MainContent } from "./main-content";

const queryClient = new QueryClient();

export const App = () => {
  const [isLoggedIn] = useState(true);

  if (isLoggedIn) return <LoginPage />;
  
  return (
    <div className="flex h-screen overflow-hidden">
      <QueryClientProvider client={queryClient}>
        <Navbar />
        <MainContent />
        <ToastContainer />
      </QueryClientProvider>
    </div>
  );
};
