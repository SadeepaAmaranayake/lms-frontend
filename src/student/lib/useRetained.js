import { useState } from "react";

/**
 * Returns `value`, or the last non-null value while `value` is null.
 * Lets a drawer or modal keep its content during the close animation
 * after the parent has already cleared the selection.
 */
export default function useRetained(value) {
  const [retained, setRetained] = useState(value);
  if (value != null && value !== retained) {
    setRetained(value);
  }
  return value ?? retained;
}
