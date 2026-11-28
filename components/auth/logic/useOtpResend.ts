"use client";

import { useState, useTransition } from "react";
import { resendOtpAction } from "@/components/actions/auth";

export function useOtpResend() {
  const [resendFeedback, setResendFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [resending, startResend] = useTransition();

  const resendOtp = (email: string) => {
    setResendFeedback(null);
    startResend(async () => {
      const result = await resendOtpAction(email);
      setResendFeedback(result);
    });
  };

  return { resendFeedback, resending, resendOtp };
}
