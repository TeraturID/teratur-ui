import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getAuthErrorMessage } from "@/features/auth/utils/getAuthErrorMessage";
import { ROUTES } from "@/shared/constants/routes";

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

const MISSING_TOKEN_MESSAGE =
  "Tautan reset password tidak lengkap atau sudah kedaluwarsa. Minta tautan baru untuk melanjutkan.";

export const useResetPasswordForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";
  const { resetPassword, isResettingPassword } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmError, setConfirmError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | undefined>();
  const [serverTokenError, setServerTokenError] = useState<string | null>(null);

  const missingTokenError = token ? null : MISSING_TOKEN_MESSAGE;
  const tokenError = missingTokenError ?? serverTokenError;
  const mismatchError =
    confirmPassword.length > 0 && confirmPassword !== password
      ? "Password tidak cocok."
      : undefined;
  const confirmHelper =
    confirmPassword.length > 0 && confirmPassword === password
      ? "Password cocok."
      : undefined;

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setPasswordError(undefined);
    setConfirmError(undefined);
    setFormError(undefined);
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    setConfirmError(undefined);
    setFormError(undefined);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(undefined);

    if (!token) {
      setServerTokenError(MISSING_TOKEN_MESSAGE);
      return;
    }

    let hasError = false;

    if (!password) {
      setPasswordError("Password baru wajib diisi.");
      hasError = true;
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      setPasswordError("Password baru minimal 8 karakter.");
      hasError = true;
    } else if (password.length > MAX_PASSWORD_LENGTH) {
      setPasswordError("Password baru maksimal 128 karakter.");
      hasError = true;
    }

    if (!confirmPassword) {
      setConfirmError("Konfirmasi password wajib diisi.");
      hasError = true;
    } else if (confirmPassword !== password) {
      setConfirmError("Password tidak cocok.");
      hasError = true;
    }

    if (hasError) return;

    try {
      await resetPassword({ token, newPassword: password });
      navigate(ROUTES.AUTH.LOGIN, {
        replace: true,
        state: { resetSuccess: true },
      });
    } catch (err) {
      const error = err as { response?: { status?: number } };
      const message = getAuthErrorMessage(
        err,
        "Gagal menyimpan password baru. Silakan coba lagi.",
      );
      const isTokenError =
        error.response?.status === 400 &&
        /token|tautan|kadaluarsa/i.test(message);

      if (isTokenError) {
        setServerTokenError(message);
      } else {
        setFormError(message);
      }
      toast.error(message);
    }
  };

  return {
    tokenError,
    password,
    confirmPassword,
    passwordError,
    confirmError: confirmError ?? mismatchError,
    confirmHelper,
    formError,
    showPassword,
    showConfirmPassword,
    isResettingPassword,
    handlePasswordChange,
    handleConfirmPasswordChange,
    setShowPassword,
    setShowConfirmPassword,
    handleSubmit,
  };
};
