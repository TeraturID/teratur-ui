import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ROUTES } from "@/shared/constants/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { getAuthErrorMessage } from "@/features/auth/utils/getAuthErrorMessage";
import type { RegisterFormState } from "@/features/auth/types";

const INITIAL_FORM: RegisterFormState = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  registrationId: "",
  onboardingToken: "",
  businessName: "",
  businessType: "restaurant",
  country: "Indonesia",
  province: "DKI Jakarta",
  city: "Jakarta",
  plan: "pro",
  acceptedTerms: true,
};

export const useRegisterFlow = () => {
  const navigate = useNavigate();
  const {
    registerStart,
    verifyOtp,
    resendOtp,
    completeRegistration,
    isRegistering,
    isVerifyingOtp,
    isResendingOtp,
    isCompletingRegistration,
  } = useAuth();

  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [formData, setFormData] = useState<RegisterFormState>(INITIAL_FORM);

  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleStep1Submit = async () => {
    try {
      const res = await registerStart({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });
      setFormData((prev) => ({ ...prev, registrationId: res.registrationId }));
      toast.success("Kode OTP telah dikirim ke email Anda!");
      setStep(2);
    } catch (err) {
      toast.error(getAuthErrorMessage(err, "Gagal memulai registrasi."));
    }
  };

  const handleStep2Verify = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      toast.error("Kode OTP harus 6 digit.");
      return;
    }
    try {
      const res = await verifyOtp({
        registrationId: formData.registrationId,
        otp: otpCode,
      });
      setFormData((prev) => ({
        ...prev,
        onboardingToken: res.onboardingToken,
      }));
      toast.success("Email berhasil diverifikasi!");
      setStep(3);
    } catch (err) {
      toast.error(
        getAuthErrorMessage(err, "Kode OTP salah atau kadaluarsa.")
      );
    }
  };

  const handleResendOtp = async () => {
    if (!formData.registrationId) {
      toast.error("ID registrasi tidak ditemukan. Silakan mulai ulang.");
      return;
    }
    try {
      await resendOtp(formData.registrationId);
      toast.success("Kode OTP baru telah dikirimkan ke email.");
    } catch (err) {
      toast.error(getAuthErrorMessage(err, "Gagal mengirim ulang OTP."));
    }
  };

  const handleStep3Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.businessName) {
      toast.error("Nama bisnis wajib diisi.");
      return;
    }
    try {
      const res = await completeRegistration({
        onboardingToken: formData.onboardingToken,
        businessName: formData.businessName,
        businessType: formData.businessType,
        country: formData.country,
        province: formData.province,
        city: formData.city,
        plan: formData.plan,
        acceptedTerms: formData.acceptedTerms,
      });
      toast.success(
        `Selamat datang di Teratur.ID, ${res.user.fullName}! Bisnis Anda siap dikelola.`
      );
      navigate(ROUTES.DASHBOARD.HOME);
    } catch (err) {
      toast.error(
        getAuthErrorMessage(err, "Gagal menyelesaikan pendaftaran bisnis.")
      );
    }
  };

  return {
    step,
    totalSteps,
    otp,
    setOtp,
    formData,
    setFormData,
    goBack,
    handleStep1Submit,
    handleStep2Verify,
    handleResendOtp,
    handleStep3Submit,
    isRegistering,
    isVerifyingOtp,
    isResendingOtp,
    isCompletingRegistration,
  };
};

export type RegisterFlow = ReturnType<typeof useRegisterFlow>;
