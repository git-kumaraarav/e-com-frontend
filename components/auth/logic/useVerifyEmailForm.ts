"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { resendOtpAction, verifyEmailAction } from "@/components/actions/auth";
import type { OtpActionState } from "@/types/auth";

export function useVerifyEmailForm(initialEmail = "") {
  const router = useRouter();
  const initialState: OtpActionState = { errors: {}, email: initialEmail };
  const [state, formAction, pending] = useActionState(
    verifyEmailAction,
    initialState,
  );
  const [email, setEmail] = useState(initialEmail);
  const [resendFeedback, setResendFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [resending, startResend] = useTransition();

  useEffect(() => {
    if (state.verified) {
      router.push("/login?verified=1");
    }
  }, [router, state.verified]);

  const handleResend = () => {
    setResendFeedback(null);
    startResend(async () => {
      const result = await resendOtpAction(email);
      setResendFeedback(result);
    });
  };

  return {
    state,
    formAction,
    pending,
    email,
    setEmail,
    resendFeedback,
    resending,
    handleResend,
  };
}
