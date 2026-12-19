export interface LoginFormState {
  email: string;
  password: string;
  showPassword: boolean;
  rememberMe: boolean;
}

export type RegisterBusinessType = "restaurant" | "retail" | "service";
export type RegisterPlan = "free_trial" | "starter" | "growth" | "pro" | "business";

export interface RegisterFormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  registrationId: string;
  onboardingToken: string;
  businessName: string;
  businessType: RegisterBusinessType;
  country: string;
  province: string;
  city: string;
  plan: RegisterPlan;
  acceptedTerms: boolean;
}
