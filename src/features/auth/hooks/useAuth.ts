import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/shared/lib/apiClient';
import { authStorage } from '@/shared/lib/authStorage';
import { unwrap } from '@/shared/lib/apiResponse';
import type {
  LoginResponseData,
  RegisterStartResponseData,
  VerifyOtpResponseData,
  MeProfile,
  PlanCode,
  User,
  Organization,
  Outlet,
  Subscription,
} from '@/shared/types/api';

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterStartPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface VerifyOtpPayload {
  registrationId: string;
  otp: string;
}

export interface CompleteRegistrationPayload {
  onboardingToken: string;
  businessName: string;
  businessType: 'restaurant' | 'retail' | 'service';
  country: string;
  province: string;
  city: string;
  plan: PlanCode;
  acceptedTerms: boolean;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

export const useAuth = () => {
  const queryClient = useQueryClient();

  // Login
  const loginMutation = useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const res = await apiClient.post('/auth/login', payload);
      const data = unwrap<LoginResponseData>(res);
      authStorage.saveAuthSession(data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  // Register - Step 1: Start
  const registerStartMutation = useMutation({
    mutationFn: async (payload: RegisterStartPayload) => {
      const res = await apiClient.post('/auth/register', payload);
      return unwrap<RegisterStartResponseData>(res);
    },
  });

  // Register - Step 2: Verify OTP
  const verifyOtpMutation = useMutation({
    mutationFn: async (payload: VerifyOtpPayload) => {
      const res = await apiClient.post('/auth/otp/verify', payload);
      return unwrap<VerifyOtpResponseData>(res);
    },
  });

  // Resend OTP
  const resendOtpMutation = useMutation({
    mutationFn: async (registrationId: string) => {
      const res = await apiClient.post('/auth/otp/resend', { registrationId });
      return unwrap<{ email: string; otpExpiresAt: string }>(res);
    },
  });

  // Register - Step 3: Complete Business & Plan
  const completeRegistrationMutation = useMutation({
    mutationFn: async (payload: CompleteRegistrationPayload) => {
      const res = await apiClient.post('/auth/register/complete', payload);
      const data = unwrap<LoginResponseData>(res);
      authStorage.saveAuthSession(data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });

  // Current User Profile
  const meQuery = useQuery({
    queryKey: ['me'],
    queryFn: async () => unwrap<MeProfile>(await apiClient.get('/me')),
    enabled: authStorage.isAuthenticated(),
    staleTime: 1000 * 60 * 10,
  });

  // Logout
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const refreshToken = authStorage.getRefreshToken();
      try {
        if (refreshToken) {
          await apiClient.post('/auth/logout', { refreshToken });
        }
      } catch {
        // silent fail on network/expired logout
      } finally {
        authStorage.clearAuthSession();
        queryClient.clear();
      }
    },
  });

  // Change Password (butuh login)
  const changePasswordMutation = useMutation({
    mutationFn: async (payload: ChangePasswordPayload) => {
      await apiClient.post('/auth/change-password', payload);
    },
  });

  // Forgot Password
  const forgotPasswordMutation = useMutation({
    mutationFn: async (email: string) => {
      const res = await apiClient.post('/auth/forgot-password', { email });
      return unwrap<{ message: string }>(res);
    },
  });

  // Reset Password (dari tautan email)
  const resetPasswordMutation = useMutation({
    mutationFn: async (payload: ResetPasswordPayload) => {
      await apiClient.post('/auth/reset-password', payload);
    },
  });

  return {
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,

    registerStart: registerStartMutation.mutateAsync,
    isRegistering: registerStartMutation.isPending,

    verifyOtp: verifyOtpMutation.mutateAsync,
    isVerifyingOtp: verifyOtpMutation.isPending,

    resendOtp: resendOtpMutation.mutateAsync,
    isResendingOtp: resendOtpMutation.isPending,

    completeRegistration: completeRegistrationMutation.mutateAsync,
    isCompletingRegistration: completeRegistrationMutation.isPending,

    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,

    profile: meQuery.data,
    user: (meQuery.data as MeProfile | undefined) || authStorage.getUser(),
    organization: authStorage.getOrganization() as Organization | null,
    outlet: authStorage.getOutlet() as Outlet | null,
    subscription: authStorage.getSubscription() as Subscription | null,
    isAuthenticated: authStorage.isAuthenticated(),
    isLoadingMe: meQuery.isLoading,

    changePassword: changePasswordMutation.mutateAsync,
    isChangingPassword: changePasswordMutation.isPending,
    forgotPassword: forgotPasswordMutation.mutateAsync,
    isSendingForgotPassword: forgotPasswordMutation.isPending,
    resetPassword: resetPasswordMutation.mutateAsync,
    isResettingPassword: resetPasswordMutation.isPending,
  };
};

export type AuthUser = User;
