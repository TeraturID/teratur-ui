import React from "react";
import { AuthTextField } from "./ui/AuthField";

interface LoginEmailFieldProps {
  email: string;
  setEmail: (v: string) => void;
  isMobile: boolean;
}

export const LoginEmailField: React.FC<LoginEmailFieldProps> = ({
  email,
  setEmail,
  isMobile,
}) => {
  const id = isMobile ? "login-email-mobile" : "login-email-desktop";

  return (
    <AuthTextField
      id={id}
      label="Email"
      type="email"
      autoComplete="email"
      value={email}
      onChange={(event) => setEmail(event.target.value)}
    />
  );
};
