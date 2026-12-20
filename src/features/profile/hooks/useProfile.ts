import { useProfileData } from "@/features/profile/hooks/useProfileData";
import { useProfileForms } from "@/features/profile/hooks/useProfileForms";
import { useProfileSecurity } from "@/features/profile/hooks/useProfileSecurity";

export const useProfile = () => {
  const data = useProfileData();
  const forms = useProfileForms({
    user: data.user,
    bisnis: data.bisnis,
    currentOutlet: data.currentOutlet,
  });
  const security = useProfileSecurity({
    serverNotif: data.serverNotif,
    email: data.user?.email,
  });

  return {
    user: data.user,
    bisnis: data.bisnis,
    isLoading: data.isLoading,
    isError: data.isError,
    onRetry: data.onRetry,
    ...forms,
    ...security,
  };
};

export type ProfileState = ReturnType<typeof useProfile>;
