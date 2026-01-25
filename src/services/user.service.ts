import { apiFetch } from "@/lib/auth/api";
import type { UpdateProfilePayload, User } from "@/types/user";

export function getUserProfile() {
  return apiFetch<User>({
    endpoint: "/user/profile",
  });
}
//  call like this 
//  const {
//     data: user,
//     isLoading: userLoading,
//     error: userError,
//   } = useUserProfile();


/* ---------- UPDATE (POST / PUT) ---------- */
export function updateUserProfile(payload: UpdateProfilePayload) {
  return apiFetch<User>({
    endpoint: "/user/profile",
    options: {
      method: "PUT", // or "POST" based on backend
      body: JSON.stringify(payload),
    },
  });
}