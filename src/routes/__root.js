import React from "react";
import { Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AdminProvider } from "../lib/admin/store.js";
import { Toaster } from "../components/ui/sonner.js";

const queryClient = new QueryClient();

export default function Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <Outlet />
        <Toaster position="top-right" richColors />
      </AdminProvider>
    </QueryClientProvider>
  );
}
