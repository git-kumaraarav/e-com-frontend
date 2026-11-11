"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "@/components/actions/register";
import type { AuthFormState } from "@/types/auth";

const initialState: AuthFormState = { errors: {} };

export function useAuthForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(registerAction, initialState);

  useEffect(() => {
    if (state.registered) {
      router.push("/login");
    }
  }, [router, state.registered]);

  return { state, formAction, pending };
}
