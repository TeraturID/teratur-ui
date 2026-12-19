import React from "react";
import { LoginEmailField } from "./LoginEmailField";
import { LoginPasswordField } from "./LoginPasswordField";
import { LoginRememberRow } from "./LoginRememberRow";
import { LoginSubmitButton } from "./LoginSubmitButton";
import { LoginDesktopFooter } from "./LoginDesktopFooter";

export interface LoginFormFieldsProps {
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  showPassword: boolean;
  setShowPassword: (v: boolean) => void;
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  loading: boolean;
  handleSubmit: (e: React.FormEvent) => void;
  inputVariant?: "mobile" | "desktop";
}

export const LoginFormFields: React.FC<LoginFormFieldsProps> = ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  loading,
  handleSubmit,
  inputVariant = "desktop",
}) => {
  const isMobile = inputVariant === "mobile";

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <LoginEmailField email={email} setEmail={setEmail} isMobile={isMobile} />

        <LoginPasswordField
          password={password}
          setPassword={setPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          isMobile={isMobile}
        />

        <LoginRememberRow
          rememberMe={rememberMe}
          setRememberMe={setRememberMe}
          isMobile={isMobile}
        />

        <LoginSubmitButton loading={loading} isMobile={isMobile} />
      </form>

      {!isMobile && <LoginDesktopFooter />}
    </>
  );
};
