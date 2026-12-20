import { Navigate, Outlet, useLocation } from "react-router-dom";
import { authStorage } from "@/shared/lib/authStorage";
import { ROUTES } from "@/shared/constants/routes";

export const ProtectedRoute = () => {
  const location = useLocation();

  if (!authStorage.isAuthenticated()) {
    return (
      <Navigate
        to={ROUTES.AUTH.LOGIN}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
};
