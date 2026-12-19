import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getAuthErrorMessage } from "@/features/auth/utils/getAuthErrorMessage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = (value: string): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return "Email wajib diisi.";
  if (!EMAIL_PATTERN.test(trimmed)) return "Format email tidak valid.";
  return undefined;
};

export const useForgotPasswordFlow = () => {
  const { forgotPassword, isSendingForgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError(undefined);
  };

  const sendResetEmail = async (value: string, successMessage: string) => {
    const trimmed = value.trim();
    const validationError = validateEmail(trimmed);
    if (validationError) {
      setEmailError(validationError);
      return;
    }

    try {
      await forgotPassword(trimmed);
      setSentEmail(trimmed);
      setEmailError(undefined);
      toast.success(successMessage);
    } catch (err) {
      const message = getAuthErrorMessage(
        err,
        "Gagal mengirim tautan reset. Silakan coba lagi.",
      );
      setEmailError(message);
      toast.error(message);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendResetEmail(
      email,
      "Jika email terdaftar, tautan reset telah dikirim.",
    );
  };

  const handleResend = () => {
    if (!sentEmail) return;
    void sendResetEmail(
      sentEmail,
      "Jika email terdaftar, tautan reset telah dikirim ulang.",
    );
  };

  const handleChangeEmail = () => {
    setSentEmail(null);
    setEmailError(undefined);
  };

  return {
    email,
    emailError,
    sentEmail,
    isSending: isSendingForgotPassword,
    handleEmailChange,
    handleSubmit,
    handleResend,
    handleChangeEmail,
  };
};
