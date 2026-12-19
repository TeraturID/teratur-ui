import React from "react";
import { Spinner } from "../Spinner";
import {
  AUTH_BUTTON_PRIMARY_CLASS,
  AUTH_BUTTON_SECONDARY_CLASS,
} from "./authStyles";

interface AuthButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  loading?: boolean;
  loadingLabel?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export const AuthButton: React.FC<AuthButtonProps> = ({
  loading = false,
  loadingLabel = "Memproses...",
  variant = "primary",
  type = "button",
  disabled,
  className = "",
  children,
  ...props
}) => (
  <button
    {...props}
    type={type}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={`${
      variant === "primary"
        ? AUTH_BUTTON_PRIMARY_CLASS
        : AUTH_BUTTON_SECONDARY_CLASS
    } ${className}`}
  >
    {loading ? (
      <>
        <Spinner />
        {loadingLabel}
      </>
    ) : (
      children
    )}
  </button>
);
