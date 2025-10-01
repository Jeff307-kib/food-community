import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogOverlay,
} from "@/components/ui/dialog";
import type { RootState } from "@/app/store";
import { useSelector } from "react-redux";

interface Props {
  register: () => void;
  login: () => void;
}

export default function JoinCommunityModal({ register, login }: Props) {
  const [open, setOpen] = useState(false);

  const user = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!user.isLoggedIn) {
      const timer = setTimeout(() => setOpen(true), 5000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Overlay */}
      <DialogOverlay className="fixed inset-0 bg-black/40 z-40 transition-opacity" />

      {/* Modal content */}
      <DialogContent
        className={`fixed z-50 top-1/2 left-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 
          rounded-lg bg-card p-6 shadow-lg 
          transform transition-all duration-300 ease-out
          ${open ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-semibold text-foreground">
            Join Our Community! 🎉
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground mt-2">
            Become a community member to unlock exclusive recipes and features.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 flex justify-center gap-3">
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => {
              setOpen(false);
              register();
            }}
          >
            Register
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setOpen(false);
              login();
            }}
          >
            Log In
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
