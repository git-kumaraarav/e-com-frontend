"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  createAddressAction,
  type AddressFormState,
} from "@/components/actions/addresses";
import type { Address } from "@/types/backend";

const initialState: AddressFormState = { errors: {} };

export function useAddressForm(onCreated?: (address: Address) => void) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    createAddressAction,
    initialState,
  );

  useEffect(() => {
    if (state.saved && state.address) {
      formRef.current?.reset();
      onCreated?.(state.address);
    }
  }, [onCreated, state.address, state.saved]);

  return { formRef, state, formAction, pending };
}
