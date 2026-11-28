// Base Builder Code (ERC-8021) attribution.
//
// When VITE_BUILDER_CODE is set (a code like `bc_b7k3p9da`, issued on
// dashboard.base.org), every StackD write carries it as a dataSuffix so Base
// attributes the transaction to this app. The suffix is generated with
// `Attribution.toDataSuffix` from `ox/erc8021` — the encoding Base documents
// (docs.base.org/specifications/builder-codes/for-app-developers). Verified
// against Base's published example: `bc_b7k3p9da` ->
// 0x62635f62376b33703964610b0080218021802180218021802180218021.
//
// Empty or malformed code = no suffix, writes go through unchanged (safe).

import { Attribution } from "ox/erc8021";
import type { Hex } from "viem";

const BUILDER_CODE = (import.meta.env.VITE_BUILDER_CODE as string | undefined)?.trim() || undefined;

// A Builder Code looks like `bc_b7k3p9da` — `bc_` + lowercase alphanumerics.
const BUILDER_CODE_PATTERN = /^bc_[a-z0-9]+$/i;

export function getBuilderCode(): string | undefined {
  if (!BUILDER_CODE) return undefined;
  if (!BUILDER_CODE_PATTERN.test(BUILDER_CODE)) {
    console.warn(`[stackd] Ignoring malformed VITE_BUILDER_CODE: ${BUILDER_CODE}`);
    return undefined;
  }
  return BUILDER_CODE;
}

// ERC-8021 dataSuffix for StackD writes, or undefined when no code is set.
export function getBuilderCodeSuffix(): Hex | undefined {
  const code = getBuilderCode();
  if (!code) return undefined;
  return Attribution.toDataSuffix({ codes: [code] });
}
