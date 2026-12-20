import { useMe } from "@/features/core/hooks/useMe";
import { useOutlets } from "@/features/core/hooks/useOutlets";
import { useOrganizations } from "@/features/core/hooks/useOrganizations";
import { useBilling } from "@/features/billing/hooks/useBilling";
import {
  buildBisnisProfile,
  buildUserProfile,
  mapServerNotif,
} from "@/features/profile/utils/profileMappers";

export const useProfileData = () => {
  const { profile, isLoadingProfile, profileError, refetchProfile } = useMe();
  const { outlets, activeOutletId, isLoadingOutlets } = useOutlets();
  const { organization, isLoading: isLoadingOrg } = useOrganizations();
  const { subscription, isLoadingSubscription } = useBilling();

  const currentOutlet =
    outlets.find((o) => o.id === activeOutletId) || outlets[0];
  const user = buildUserProfile(profile);
  const bisnis = buildBisnisProfile(currentOutlet, organization, subscription);
  const serverNotif = profile
    ? mapServerNotif(profile.notificationPreferences)
    : null;

  return {
    currentOutlet,
    user,
    bisnis,
    serverNotif,
    isLoading:
      isLoadingProfile ||
      isLoadingOutlets ||
      isLoadingOrg ||
      isLoadingSubscription,
    isError: Boolean(profileError),
    onRetry: () => refetchProfile(),
  };
};
