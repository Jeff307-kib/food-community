import { useState } from "react";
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
import { setCredentials } from "./authSlice";
import { useRegisterUserMutation } from "@/api/apiSlice";

interface RegisterModalProps {
  open: boolean;
  setOpen: () => void;
  login: () => void;
}

export default function RegisterModal({
  open,
  setOpen,
  login,
}: RegisterModalProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");

  const inputClasses =
    "rounded-lg border border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors";
  const labelClasses = "font-medium text-sm text-foreground";

  //Handle Register
  const dispatch = useDispatch();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const handleRegister = async () => {
    const trimmedName = username.trim();

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setFormError("Name must be between 2 and 50 characters long.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      setFormError("Please enter a valid email address!");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      setFormError(
        "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character!"
      );
      return;
    }

    if (password != confirmPassword) {
      setFormError("Passwords Do Not Matched!");
      return;
    }

    const formData = new FormData();
    formData.append("name", trimmedName);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("profileImage", profileImage ?? "");

    try {
      const result = await registerUser(formData).unwrap();
      dispatch(setCredentials(result.data));
      console.log("result", result);
      setUsername("");
      setEmail("");
      setPassword("");
      setProfileImage(null);
      setConfirmPassword("");
      setFormError("");
      setOpen();
    } catch (err) {
      console.log(err);
      setFormError("Unexpected Error Occured. Please Try Again!");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />

      <DialogContent className="fixed z-50 top-1/2 left-1/2 w-[95%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-8 shadow-2xl animate-in fade-in-90 zoom-in-95">
        <DialogHeader className="text-center space-y-2">
          <DialogTitle className="text-3xl font-extrabold text-foreground">
            Get Started
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Create your account in just a few clicks.
          </DialogDescription>
        </DialogHeader>
        {formError && <p className="text-destructive">{formError}</p>}
        <div className="mt-6 space-y-4">
          <div className="space-y-1">
            <Label htmlFor="username" className={labelClasses}>
              Username
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. janesmith"
              className={inputClasses}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="email" className={labelClasses}>
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. jane.smith@example.com"
              className={inputClasses}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="profileImage">Profile Image</Label>
            <Input
              id="profileImage"
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setProfileImage(e.target.files[0]);
                }
              }}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password" className={labelClasses}>
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClasses}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="confirmPassword" className={labelClasses}>
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClasses}
              required
            />
          </div>
        </div>
        <Button
          className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          onClick={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? "Creating..." : "Create Account"}
        </Button>
        <DialogFooter className="mt-6 flex flex-col items-center gap-3 w-full">
          <p className="text-sm text-muted-foreground text-center w-full">
            Already have an account?{" "}
            <small
              className="text-primary hover:underline font-semibold cursor-pointer"
              onClick={() => {
                login();
                setOpen();
              }}
            >
              Log in here.
            </small>
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
