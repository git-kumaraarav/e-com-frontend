"use server";

import { revalidatePath } from "next/cache";
import { updateCurrentUser } from "@/lib/api";
import { ApiError, getUserErrorMessage } from "@/lib/errors";
import type { BackendUser } from "@/types/backend";

export type ProfileFormState = {
  saved?: boolean;
  message?: string;
  user?: BackendUser;
  errors: {
    major?: string;
    name?: string;
    email?: string;
  };
};

export async function updateProfileAction(
  _initialState: ProfileFormState,
  formData: FormData,
): Promise<ProfileFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) {
    return {
      errors: {
        name: !name ? "Name is required." : undefined,
        email: !email ? "Email is required." : undefined,
      },
    };
  }

  try {
    const user = await updateCurrentUser({ name, email });
    revalidatePath("/u/manage-account");
    return {
      saved: true,
      message: "Profile updated successfully.",
      user,
      errors: {},
    };
  } catch (error) {
    console.error("Profile update failed:", error);
    const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
    return {
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        major: getUserErrorMessage(error, "Unable to update your profile."),
      },
    };
  }
}
