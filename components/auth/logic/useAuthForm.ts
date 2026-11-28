"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "@/components/actions/auth";
import type { AuthFormState } from "@/types/auth";

const initialState: AuthFormState = { errors: {} };

export function useAuthForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    registerAction,
    initialState,
  );

  useEffect(() => {
    if (state.registered) {
      const target = state.email
        ? `/verify-email?email=${encodeURIComponent(state.email)}`
        : "/verify-email";
      router.push(target);
    }
  }, [router, state.email, state.registered]);

  return { state, formAction, pending };
}
