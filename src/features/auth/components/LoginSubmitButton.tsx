import React from "react";
import { AuthButton } from "./ui/AuthButton";

interface LoginSubmitButtonProps {
  loading: boolean;
  isMobile: boolean;
}

export const LoginSubmitButton: React.FC<LoginSubmitButtonProps> = ({
  loading,
  isMobile,
}) => (
  <AuthButton
    id={isMobile ? "login-submit-mobile" : "login-submit-desktop"}
    type="submit"
    loading={loading}
    className="mt-3"
  >
    Masuk
  </AuthButton>
);
