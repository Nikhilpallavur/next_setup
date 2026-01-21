import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "@/services/user.service";

export function useUserProfile() {
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: getUserProfile,
  });
}
