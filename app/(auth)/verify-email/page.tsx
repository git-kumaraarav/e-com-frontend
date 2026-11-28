import { Suspense } from "react";
import VerifyEmailForm from "@/components/auth/ui/VerifyEmailForm";

async function VerifyEmailContent({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email = "" } = await searchParams;
  return <VerifyEmailForm initialEmail={email} />;
}

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  return (
    <div className="flex min-h-96 items-center justify-center">
      <Suspense fallback={null}>
        <VerifyEmailContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
