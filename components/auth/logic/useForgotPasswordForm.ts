"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  forgotPasswordAction,
  resendOtpAction,
  resetPasswordAction,
} from "@/components/actions/auth";
import type { OtpActionState } from "@/types/auth";

const initialState: OtpActionState = { errors: {} };

export function useForgotPasswordForm() {
  const router = useRouter();
  const [requestState, requestAction, requestPending] = useActionState(
    forgotPasswordAction,
    initialState,
  );
  const [resetState, resetAction, resetPending] = useActionState(
    resetPasswordAction,
    initialState,
  );
  const [email, setEmail] = useState("");
  const [resendFeedback, setResendFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [resending, startResend] = useTransition();

  const activeEmail = resetState.email || requestState.email || email;
  const otpSent = Boolean(requestState.sent || resetState.sent);

  useEffect(() => {
    if (resetState.reset) {
      router.push("/login?reset=1");
    }
  }, [resetState.reset, router]);

  const handleResend = () => {
    setResendFeedback(null);
    startResend(async () => {
      const result = await resendOtpAction(activeEmail);
      setResendFeedback(result);
    });
  };

  return {
    email,
    setEmail,
    activeEmail,
    otpSent,
    requestState,
    requestAction,
    requestPending,
    resetState,
    resetAction,
    resetPending,
    resendFeedback,
    resending,
    handleResend,
  };
}
