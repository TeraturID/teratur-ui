import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";

import { router } from "./router";
import "./index.css";
import { LoadingSkeleton } from "./components/shared/LoadingSkeleton/LoadingSkeleton";
import { AppThemeProvider } from "./components";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AppThemeProvider>
          <Suspense fallback={<LoadingSkeleton />}>
            <RouterProvider router={router} />
          </Suspense>
          <Toaster position="top-right" richColors />
        </AppThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
);
