import { StrictMode, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import { LoadingSkeleton } from "@/shared/ui/LoadingSkeleton";
import { setUnauthorizedHandler } from "@/shared/lib/apiClient";
import { ROUTES } from "@/shared/constants/routes";
import { PwaRuntime } from "@/shared/pwa";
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
  router.navigate(ROUTES.AUTH.LOGIN, { replace: true });
});

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <StrictMode>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <Suspense fallback={<LoadingSkeleton />}>
            {children}
          </Suspense>
          <PwaRuntime />
          <Toaster position="top-right" richColors />
        </QueryClientProvider>
      </HelmetProvider>
    </StrictMode>
  );
};
