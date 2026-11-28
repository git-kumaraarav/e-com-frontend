"use client";

import { useActionState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  updateProfileAction,
  type ProfileFormState,
} from "@/components/actions/profile";
import { useStore } from "@/lib/store";
import type { BackendUser } from "@/types/backend";

export function useProfileForm(initialUser: BackendUser) {
  const { setUser } = useStore();
  const { update } = useSession();
  const initialState: ProfileFormState = {
    errors: {},
    user: initialUser,
  };
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState,
  );

  useEffect(() => {
    if (state.saved && state.user) {
      const updatedUser = {
        name: state.user.name ?? state.user.email,
        email: state.user.email,
      };
      setUser(updatedUser);
      update({ user: updatedUser }).catch((error) => {
        console.error("Unable to refresh session user details:", error);
      });
    }
  }, [setUser, state.saved, state.user, update]);

  return { state, formAction, pending };
}
