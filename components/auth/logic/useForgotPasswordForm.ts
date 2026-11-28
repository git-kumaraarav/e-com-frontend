"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  forgotPasswordAction,
  resetPasswordAction,
} from "@/components/actions/auth";
import { useOtpResend } from "@/components/auth/logic/useOtpResend";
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
  const { resendFeedback, resending, resendOtp } = useOtpResend();

  const activeEmail = resetState.email || requestState.email || email;
  const otpSent = Boolean(requestState.sent || resetState.sent);

  useEffect(() => {
    if (resetState.reset) {
      router.push("/login?reset=1");
    }
  }, [resetState.reset, router]);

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
    handleResend: () => resendOtp(activeEmail),
  };
}
