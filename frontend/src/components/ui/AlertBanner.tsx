import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

type AlertVariant = "error" | "success" | "info";

interface AlertBannerProps {
  variant: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const VARIANT_STYLES: Record<
  AlertVariant,
  { container: string; role: "alert" | "status" }
> = {
  error: {
    container: "border-error bg-error-tint text-on-error-tint",
    role: "alert",
  },
  success: {
    container: "border-success bg-success-tint text-on-success-tint",
    role: "status",
  },
  info: {
    container: "border-accent bg-accent-tint text-on-accent-tint",
    role: "status",
  },
};

function AlertIcon({ variant }: { variant: AlertVariant }) {
  if (variant === "success") {
    return <CheckCircle2 className="w-[18px] h-[18px] shrink-0 mt-0.5" aria-hidden="true" />;
  }
  if (variant === "info") {
    return <Info className="w-[18px] h-[18px] shrink-0 mt-0.5" aria-hidden="true" />;
  }
  return <AlertCircle className="w-[18px] h-[18px] shrink-0 mt-0.5" aria-hidden="true" />;
}

/**
 * Semantic status/error banner that communicates state with both icon and text.
 */
export function AlertBanner({
  variant,
  title,
  children,
  className = "",
}: AlertBannerProps) {
  const style = VARIANT_STYLES[variant];

  return (
    <div
      role={style.role}
      className={`p-4 rounded border flex items-start gap-2 ${style.container} ${className}`}
    >
      <AlertIcon variant={variant} />
      <div className="font-body text-body-sm">
        {title ? <p className="font-title text-title-sm mb-1">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
