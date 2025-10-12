import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useDispatch } from "react-redux";
import { useLoginUserMutation } from "@/api/apiSlice";
import { setCredentials } from "./authSlice";
import { useCheckSessionQuery } from "@/api/apiSlice";

interface LoginModalProps {
  open: boolean;
  setOpen: () => void;
  register: () => void;
}

export default function LoginModal({ open, setOpen, register }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [lockUntil, setLockUntil] = useState<Date | null>(null);

  const dispatch = useDispatch();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const { refetch: refetchSession } = useCheckSessionQuery();

  const inputClasses =
    "rounded-lg border border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors";
  const labelClasses = "font-medium text-sm text-foreground";

  // Compute whether login is currently locked
  const isLocked = lockUntil && lockUntil > new Date();

  // Optional: countdown timer for UI
  const [lockCountdown, setLockCountdown] = useState<number>(0);
  useEffect(() => {
    if (!isLocked) return;
    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((lockUntil!.getTime() - new Date().getTime()) / 1000)
      );
      setLockCountdown(remaining);
    }, 1000);
    return () => clearInterval(interval);
  }, [lockUntil, isLocked]);

  const handleLogin = async () => {
    if (isLocked) return;

    try {
      const result = await loginUser({ email, password }).unwrap();

      // Success: reset fields
      setEmail("");
      setPassword("");
      setFormError("");
      setLockUntil(null);

      dispatch(setCredentials(result.data));
      refetchSession();
      setOpen();
    } catch (err) {
      console.log(err);
      let message = "Something went wrong! Please try again.";

      if (err && typeof err === "object" && "data" in err) {
        const typedErr = err as { data?: { error?: string; lock_until?: string } };
        message = typedErr.data?.error || message;

        // If backend sends lock_until timestamp
        if (typedErr.data?.lock_until) {
          const lockTime = new Date(typedErr.data.lock_until);
          setLockUntil(lockTime);

          const remainingMinutes = Math.ceil(
            (lockTime.getTime() - new Date().getTime()) / 60000
          );
          message = `Account temporarily locked. Try again in ${remainingMinutes} minute(s).`;
        }
      }

      setFormError(message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />

      <DialogContent className="fixed z-50 top-1/2 left-1/2 w-[95%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-8 shadow-2xl animate-in fade-in-90 zoom-in-95">
        <DialogHeader className="text-center space-y-2">
          <DialogTitle className="text-3xl font-extrabold text-foreground">
            Welcome Back
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Log in to continue your journey.
          </DialogDescription>
        </DialogHeader>

        {formError && <p className="text-destructive text-center mt-2">{formError}</p>}

        <div className="mt-6 space-y-4">
          <div className="space-y-1">
            <Label htmlFor="email" className={labelClasses}>Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. jane.smith@example.com"
              className={inputClasses}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className={labelClasses}>Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClasses}
            />
          </div>
        </div>

        <Button
          className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors mt-4"
          onClick={handleLogin}
          disabled={isLoading || !!isLocked}
        >
          {isLocked
            ? `Locked (${lockCountdown}s)`
            : isLoading
            ? "Logging In..."
            : "Log In"}
        </Button>

        <DialogFooter className="mt-6 flex flex-col items-center gap-3 w-full">
          <p className="text-sm text-muted-foreground text-center w-full">
            Don't have an account?{" "}
            <small
              className="text-primary hover:underline font-semibold cursor-pointer"
              onClick={() => {
                register();
                setOpen();
              }}
            >
              Register here.
            </small>
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
