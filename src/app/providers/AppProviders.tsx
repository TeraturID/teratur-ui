import { StrictMode, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import { AppThemeProvider } from "@/shared/ui/ThemeConfig";
import { LoadingSkeleton } from "@/shared/ui/LoadingSkeleton";
import { setUnauthorizedHandler } from "@/shared/lib/apiClient";
import { router } from "@/app/router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

setUnauthorizedHandler(() => {
  router.navigate('/login');
});

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <StrictMode>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <AppThemeProvider>
            <Suspense fallback={<LoadingSkeleton />}>
              {children}
            </Suspense>
            <Toaster position="top-right" richColors />
          </AppThemeProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </StrictMode>
  );
};
