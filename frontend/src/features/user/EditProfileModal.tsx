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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { User } from "@/types/users.d";
import { useUpdateProfileMutation } from "@/api/apiSlice";

interface EditProfileModalProps {
  open: boolean;
  setOpen: () => void;
  user: User;
  changePassword: () =>void;
}

export default function EditProfileModal({
  open,
  setOpen,
  user,
  changePassword,
}: EditProfileModalProps) {
    const backendURL = "http://localhost/foodFusionCommunity/backend/public/";
  const [username, setUsername] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [bio, setBio] = useState("");
  const [formError, setFormError] = useState("");

  const inputClasses =
    "rounded-lg border border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors";
  const labelClasses = "font-medium text-sm text-foreground";

  useEffect(() => {
    // when modal opens, populate with user data
    setUsername(user?.name);
    setEmail(user?.email);
    setProfileImage(null);
    setBio(user?.bio ?? "");
  }, [user, open]);

  const profileURL = user?.profile_url ? `${backendURL}/${user?.profile_url}` : '';
  const getProfileImageSrc = () => {
    if (profileImage instanceof File) {
      return URL.createObjectURL(profileImage);
    }
    return profileURL || "";
  };

  const [updateProfile] = useUpdateProfileMutation();
  const handleSave = async () => {
    if (username.trim().length < 2) {
      setFormError("Username must be at least 2 characters.");
      return;
    }
    if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      setFormError("Invalid email address.");
      return;
    }

    const formData = new FormData();
    formData.append("name", username.trim());
    formData.append("email", email);
    formData.append("bio", bio);

    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    try {
      await updateProfile(formData).unwrap();
      setFormError("");
      setOpen();
    } catch (err) {
      console.error(err);
      if (err && typeof err === "object" && "data" in err) {
        const typedErr = err as { data?: { error?: string } };
        setFormError(typedErr.data?.error || "Something went wrong!");
      } else {
        setFormError("Something went wrong!");
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" />
      <DialogContent className="fixed z-50 top-1/2 left-1/2 w-[95%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-8 shadow-2xl animate-in fade-in-90 zoom-in-95">
        <DialogHeader className="text-center space-y-2">
          <DialogTitle className="text-3xl font-extrabold text-foreground">
            Edit Profile
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Update your profile details below.
          </DialogDescription>
        </DialogHeader>
        {formError && <p className="text-destructive">{formError}</p>}
        {/* Profile Image Preview */}
        <div className="flex justify-center mt-4">
          <Avatar className="h-24 w-24">
            <AvatarImage src={getProfileImageSrc()} alt={username} />
            <AvatarFallback className="bg-food text-white text-xl">
              {username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="mt-6 space-y-4">
          <div className="space-y-1">
            <Label htmlFor="username" className={labelClasses}>
              Username
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
              className={inputClasses}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="bio" className={labelClasses}>
              Bio
            </Label>
            <Input
              id="bio"
              type="text"
              placeholder="No Bio Yet!"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={inputClasses}
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="profileImage" className={labelClasses}>
              Change Profile Image
            </Label>
            <Input
              id="profileImage"
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setProfileImage(e.target.files[0]);
                }
              }}
            />
          </div>
        </div>
        <Button
          className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors mt-4"
          onClick={handleSave}
        >
          Save Changes
        </Button>
        <DialogFooter className="mt-4 flex flex-col items-center gap-3 w-full">
          <p className="text-sm text-muted-foreground text-center w-full">
            Changes will be visible immediately after saving. <span className="text-food hover:text-food/50 cursor-pointer" onClick={changePassword}>Click here to Change Your Password!</span>
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
