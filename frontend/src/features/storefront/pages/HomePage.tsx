import { useEffect } from "react";
import { LogOut, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AlertBanner } from "../../../components/ui/AlertBanner";
import { Button } from "../../../components/ui/Button";
import { useLogoutMutation } from "../../auth/hooks/useAuthMutations";
import { useAuthStore } from "../../auth/stores/auth.store";

/**
 * Minimal Atelier storefront landing route providing navigation to the auth routes
 * and session logout without inventing unimplemented catalog/product APIs.
 */
export function HomePage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const oauthAuthenticated = useAuthStore((state) => state.oauthAuthenticated);
  const logoutMutation = useLogoutMutation();

  useEffect(() => {
    document.title = "Atelier Storefront";
  }, []);

  const isAuthenticated = Boolean(user || oauthAuthenticated);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      navigate("/login");
    } catch {
      if (
        !useAuthStore.getState().user &&
        !useAuthStore.getState().oauthAuthenticated
      ) {
        navigate("/login");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-secondary text-on-surface font-body antialiased">
      <header className="bg-surface border-b border-border-default">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 h-14 md:h-20 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1 md:gap-2 text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded bg-primary text-on-primary font-display text-title-sm">
              A
            </span>
            <span className="font-display text-title-md md:text-title-lg tracking-tight uppercase">
              Atelier
            </span>
          </Link>

          <nav aria-label="Account navigation" className="flex items-center gap-4">
            {isAuthenticated ? (
              <button
                type="button"
                disabled={logoutMutation.isPending}
                onClick={handleLogout}
                className="inline-flex items-center gap-1 font-label text-label-md md:text-label-lg text-on-surface hover:text-accent cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors duration-state-change"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>
                  {logoutMutation.isPending ? "Signing out..." : "Sign Out"}
                </span>
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="font-label text-label-md md:text-label-lg text-on-surface-secondary hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors duration-state-change"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md md:text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors duration-state-change"
                >
                  Create Account
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <section className="w-full max-w-lg bg-surface border border-border-default rounded p-6 md:p-12 flex flex-col gap-6">
          <div>
            <p className="font-label text-label-sm uppercase text-accent mb-1">
              Customer Authentication
            </p>
            <h1 className="font-headline text-headline-md md:text-headline-lg text-on-surface mb-1">
              Atelier Storefront
            </h1>
            <p className="font-body text-body-md text-on-surface-secondary">
              Authentication flows are connected to the verified backend auth
              routes. Storefront catalog pages will appear here once catalog
              APIs are available.
            </p>
          </div>

          {user ? (
            <AlertBanner variant="success" title={`Signed in as ${user.name}`}>
              <p>
                {user.email} · Role: {user.role}
              </p>
            </AlertBanner>
          ) : oauthAuthenticated ? (
            <AlertBanner variant="success" title="Google OAuth session active">
              Signed in via Google OAuth cookie.
            </AlertBanner>
          ) : (
            <div className="p-4 rounded bg-surface-secondary border border-border-default flex items-start gap-2">
              <ShieldCheck
                className="w-[18px] h-[18px] text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-body-sm text-on-surface-secondary">
                Sign in or create an account to receive an HTTP-only session
                cookie from the backend.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            {isAuthenticated ? (
              <Button
                variant="secondary"
                isLoading={logoutMutation.isPending}
                onClick={handleLogout}
              >
                {logoutMutation.isPending ? "Signing out..." : "Sign Out"}
              </Button>
            ) : (
              <>
                <Button onClick={() => navigate("/login")}>Sign In</Button>
                <Button variant="secondary" onClick={() => navigate("/signup")}>
                  Create Account
                </Button>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
