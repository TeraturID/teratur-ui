import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getAuthErrorMessage } from "@/features/auth/utils/getAuthErrorMessage";
import { ROUTES } from "@/shared/constants/routes";

export const useLoginForm = () => {
  const navigate = useNavigate();
  const { login, isLoggingIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const performLogin = async (loginEmail: string, loginPass: string) => {
    try {
      const data = await login({ email: loginEmail, password: loginPass });
      toast.success(`Selamat datang, ${data.user.fullName || "Owner"}!`);
      navigate(ROUTES.DASHBOARD.HOME);
    } catch (err) {
      toast.error(
        getAuthErrorMessage(
          err,
          "Gagal masuk. Periksa kembali email dan password Anda."
        )
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Silakan lengkapi email dan password.");
      return;
    }
    performLogin(email, password);
  };

  const handleFillDemoAccount = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    toast.info("Akun demo terisi! Klik Masuk atau Masuk Langsung.");
  };

  const handleQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    performLogin(demoEmail, demoPass);
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    loading: isLoggingIn,
    handleSubmit,
    handleFillDemoAccount,
    handleQuickLogin,
  };
};
