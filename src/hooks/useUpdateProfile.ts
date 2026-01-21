import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserProfile } from "@/services/user.service";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,

    onSuccess: () => {
      // Refresh user profile after update
      queryClient.invalidateQueries({
        queryKey: ["user-profile"],
      });
    },
  });
}


// use like this -----
// import { useUpdateProfile } from "@/hooks/useUpdateProfile";
// const { mutate: updateProfile, isPending } = useUpdateProfile();
//   updateProfile({
//       name: "Updated Name",
//     })