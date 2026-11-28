"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { verifyEmailAction } from "@/components/actions/auth";
import { useOtpResend } from "@/components/auth/logic/useOtpResend";
import type { OtpActionState } from "@/types/auth";

export function useVerifyEmailForm(initialEmail = "") {
  const router = useRouter();
  const initialState: OtpActionState = { errors: {}, email: initialEmail };
  const [state, formAction, pending] = useActionState(
    verifyEmailAction,
    initialState,
  );
  const [email, setEmail] = useState(initialEmail);
  const { resendFeedback, resending, resendOtp } = useOtpResend();

  useEffect(() => {
    if (state.verified) {
      router.push("/login?verified=1");
    }
  }, [router, state.verified]);

  return {
    state,
    formAction,
    pending,
    email,
    setEmail,
    resendFeedback,
    resending,
    handleResend: () => resendOtp(email),
  };
}
