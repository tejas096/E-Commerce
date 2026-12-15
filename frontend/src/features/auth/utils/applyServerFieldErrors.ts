import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { parseApiError, type ParsedApiError } from "../../../lib/apiClient";

/**
 * Parses an API error and maps any backend Zod `errors[].path` entries onto matching
 * React Hook Form fields.
 */
export function handleAuthFormError<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
  allowedFields: readonly Path<TFieldValues>[],
): ParsedApiError {
  const parsed = parseApiError(error);

  for (const [field, message] of Object.entries(parsed.fieldErrors)) {
    const typedField = field as Path<TFieldValues>;
    if (allowedFields.includes(typedField)) {
      setError(typedField, { type: "server", message });
    }
  }

  return parsed;
}
