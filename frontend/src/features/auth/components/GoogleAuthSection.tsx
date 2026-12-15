import { Button } from "../../../components/ui/Button";
import { GoogleMark } from "../../../components/ui/GoogleMark";
import { authService } from "../services/auth.service";

interface GoogleAuthSectionProps {
  buttonLabel: string;
  dividerLabel: string;
  disabled?: boolean;
}

/**
 * Shared Google OAuth action and horizontal divider for Login and Sign Up screens.
 * Navigates directly to the backend Passport endpoint (`GET /api/auth/google`).
 */
export function GoogleAuthSection({
  buttonLabel,
  dividerLabel,
  disabled = false,
}: GoogleAuthSectionProps) {
  const handleGoogleRedirect = () => {
    window.location.assign(authService.getGoogleOAuthUrl());
  };

  return (
    <>
      <Button
        variant="secondary"
        disabled={disabled}
        onClick={handleGoogleRedirect}
      >
        <GoogleMark />
        <span>{buttonLabel}</span>
      </Button>

      <div className="relative my-4 md:my-6 flex items-center">
        <div className="flex-1 border-t border-border-default" />
        <span className="px-4 font-body text-body-sm text-on-surface-secondary">
          {dividerLabel}
        </span>
        <div className="flex-1 border-t border-border-default" />
      </div>
    </>
  );
}
