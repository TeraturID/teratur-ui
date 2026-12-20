import React from "react";
import {
  AUTH_INPUT_CLASS,
  AUTH_INPUT_ERROR_CLASS,
  AUTH_SELECT_CLASS,
  AUTH_INPUT_WITH_TRAILING_CLASS,
} from "./authStyles";

interface AuthTextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  required?: boolean;
  trailing?: React.ReactNode;
  helper?: React.ReactNode;
  helperTone?: "muted" | "success";
  error?: string;
  inputClassName?: string;
  floatingLabel?: boolean;
}

export const AuthTextField: React.FC<AuthTextFieldProps> = ({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  maxLength,
  required = true,
  trailing,
  helper,
  helperTone = "muted",
  error,
  inputClassName = "",
  floatingLabel = false,
}) => {
  const describedBy = error
    ? `${id}-error`
    : helper
      ? `${id}-helper`
      : undefined;

  return (
    <div className={floatingLabel ? "relative" : undefined}>
      <label
        htmlFor={id}
        className={
          floatingLabel
            ? "pointer-events-none absolute left-4 top-[10px] z-10 text-[11px] font-medium leading-none tracking-[0.01em] text-[#525252]"
            : "sr-only"
        }
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          required={required}
          placeholder={
            floatingLabel ? "" : (placeholder ?? label)
          }
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${AUTH_INPUT_CLASS} ${
            floatingLabel ? "pb-2 pt-[22px] leading-[1.4]" : ""
          } ${trailing ? AUTH_INPUT_WITH_TRAILING_CLASS : ""} ${
            error ? AUTH_INPUT_ERROR_CLASS : ""
          } ${inputClassName}`}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-4">
            {trailing}
          </div>
        )}
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 text-[12px] leading-[1.45] text-[#b42318]"
        >
          {error}
        </p>
      ) : helper ? (
        <p
          id={`${id}-helper`}
          className={`mt-2 text-[12px] leading-[1.45] ${
            helperTone === "success" ? "text-[#1D7F0E]" : "text-[#525252]"
          }`}
        >
          {helper}
        </p>
      ) : null}
    </div>
  );
};

interface AuthSelectFieldProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className"> {
  id: string;
  label: string;
  helper?: React.ReactNode;
  error?: string;
}

export const AuthSelectField: React.FC<AuthSelectFieldProps> = ({
  id,
  label,
  helper,
  error,
  children,
  ...props
}) => {
  const describedBy = error
    ? `${id}-error`
    : helper
      ? `${id}-helper`
      : undefined;

  return (
    <div>
      <div className="relative">
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-[10px] z-10 text-[11px] font-medium leading-none tracking-[0.01em] text-[#525252]"
        >
          {label}
        </label>
        <select
          {...props}
          id={id}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${AUTH_SELECT_CLASS} ${
            error ? AUTH_INPUT_ERROR_CLASS : ""
          }`}
        >
          {children}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-[7px] w-[7px] -translate-y-1/2 rotate-45 border-b-[1.5px] border-r-[1.5px] border-[#0A0A0A]"
        />
      </div>
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 text-[12px] leading-[1.45] text-[#b42318]"
        >
          {error}
        </p>
      ) : helper ? (
        <p
          id={`${id}-helper`}
          className="mt-2 text-[12px] leading-[1.45] text-[#525252]"
        >
          {helper}
        </p>
      ) : null}
    </div>
  );
};
