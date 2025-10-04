import { useState, useEffect } from "react";
import type { Cookbook } from "@/types/cookbook";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEditCookbookPostMutation } from "@/api/apiSlice";

interface Props {
  post: Cookbook;
  open: boolean;
  setOpen: () => void;
}

const EditPostModal = ({ post, open, setOpen }: Props) => {
  const [type, setType] = useState(post.post_type);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [formError, setFormError] = useState("");

  const [updateCookbookPost, { isLoading }] = useEditCookbookPostMutation();

  // Reset form when modal opens with new post
  useEffect(() => {
    if (open) {
      setType(post.post_type);
      setTitle(post.title);
      setContent(post.content);
      setFormError("");
    }
  }, [post, open]);

  const handleSubmit = async () => {
    if (!type) {
      setFormError("Please select a post type!");
      return;
    }
    if (!title) {
      setFormError("Please enter a title!");
      return;
    }
    if (!content) {
      setFormError("Please enter the content!");
      return;
    }

    const formData = new FormData();
    formData.append("postId", post.id);
    formData.append("title", title);
    formData.append("content", content);
    formData.append("postType", type);

    try {
      await updateCookbookPost(formData).unwrap();
      setOpen();
      console.log("Post updated!");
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
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
        </DialogHeader>

        {formError && <p className="text-destructive">{formError}</p>}

        {/* Type Selector */}
        <div className="mt-4">
          <label className="block mb-1 text-sm font-medium">Post Type</label>
          <Select value={type} onValueChange={(val) => setType(val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Tip">Tip</SelectItem>
              <SelectItem value="Experience">Experience</SelectItem>
              <SelectItem value="Question">Question</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Title */}
        <div className="mt-4">
          <label className="block mb-1 text-sm font-medium">Title</label>
          <Input
            placeholder="Enter post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Content */}
        <div className="mt-4">
          <label className="block mb-1 text-sm font-medium">Content</label>
          <Textarea
            placeholder="Write your post here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="h-32"
          />
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-2">
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
          <Button onClick={handleSubmit} className="cursor-pointer">
            {isLoading ? "Updating..." : "Update Post"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditPostModal;
