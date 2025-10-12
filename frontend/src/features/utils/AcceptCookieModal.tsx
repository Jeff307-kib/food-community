import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

const COOKIE_NAME = "cookiesAccepted";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year in seconds

// Utility to get cookie value
function getCookie(name: string) {
  const matches = document.cookie.match(
    new RegExp(
      "(?:^|; )" + name.replace(/([.$?*|{}()[]\\\/\+^])/g, "\\$1") + "=([^;]*)"
    )
  );
  return matches ? decodeURIComponent(matches[1]) : undefined;
}

// Utility to set cookie
function setCookie(name: string, value: string, maxAgeSeconds: number) {
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax`;
}

export default function AcceptCookieModal() {
  const [showModal, setShowModal] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const cookie = getCookie(COOKIE_NAME);
    if (!cookie) {
      setShowModal(true);
      // Small delay to trigger transition
      setTimeout(() => setAnimate(true), 10);
    }
  }, []);

  const handleClose = (accepted: boolean) => {
    // Set the cookie if accepted or declined
    setCookie(COOKIE_NAME, accepted ? "true" : "false", COOKIE_MAX_AGE);

    // Trigger the sinking animation
    setAnimate(false);

    // Remove modal after animation completes
    setTimeout(() => setShowModal(false), 400); // Match Tailwind transition duration
  };

  if (!showModal) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-lg transform transition-transform duration-400 ease-in-out
        ${
          animate ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Text */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground">
            🍪 We use cookies
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            We use cookies to ensure you get the best experience on our website.
            You can accept or decline cookies below. View Our{" "}
            <Link
              to="/cookiePolicy"
              className="text-food underline hover:text-food/80 transition-colors"
            >
              Cookie Policy
            </Link>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => handleClose(true)}
          >
            Accept
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleClose(false)}
          >
            Decline
          </Button>

          {/* Close icon */}
          <button
            onClick={() => handleClose(false)}
            className="p-2 rounded hover:bg-accent focus:outline-none"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
