import React from "react";
import { AuthTextField } from "./ui/AuthField";
import { PasswordVisibilityToggle } from "./PasswordVisibilityToggle";

interface LoginPasswordFieldProps {
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  isMobile: boolean;
}

export const LoginPasswordField: React.FC<LoginPasswordFieldProps> = ({
  password,
  setPassword,
  showPassword,
  setShowPassword,
  isMobile,
}) => {
  const id = isMobile ? "login-password-mobile" : "login-password-desktop";

  return (
    <AuthTextField
      id={id}
      label="Password"
      type={showPassword ? "text" : "password"}
      autoComplete="current-password"
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      trailing={
        <PasswordVisibilityToggle
          visible={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          ariaLabel={
            showPassword ? "Sembunyikan password" : "Tampilkan password"
          }
        />
      }
    />
  );
};
