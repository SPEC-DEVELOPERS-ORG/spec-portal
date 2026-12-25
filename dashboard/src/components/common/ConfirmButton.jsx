import { useEffect, useState } from "react";
import Button from "./Button";

// First click asks "are you sure?", second click does it. Resets after 4 seconds.
export default function ConfirmButton({ label, confirmLabel = "Confirm", onConfirm, ...rest }) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!asking) return;
    const t = setTimeout(() => setAsking(false), 4000);
    return () => clearTimeout(t);
  }, [asking]);

  return (
    <Button
      size="sm"
      variant={asking ? "danger" : "outline"}
      onClick={() => {
        if (asking) {
          setAsking(false);
          onConfirm();
        } else setAsking(true);
      }}
      {...rest}
    >
      {asking ? confirmLabel : label}
    </Button>
  );
}
