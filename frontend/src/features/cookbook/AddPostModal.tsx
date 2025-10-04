import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { useAddCookbookPostMutation } from "@/api/apiSlice";

interface Props {
  open: boolean;
  setOpen: () => void;
}

const AddPostModal = ({ open, setOpen }: Props) => {
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [formError, setFormError] = useState("");

  const [addCookbookPost, { isLoading }] = useAddCookbookPostMutation();

  const handleSubmit = async () => {
    if (!type) {
      setFormError("Please Select At Leaste One Post Type!");
      return;
    }

    if (!title) {
      setFormError("Please Enter Title for the Post!");
      return;
    }

    if (!content) {
      setFormError("Please Enter the content for the Post!");
      return;
    }
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("postType", type);

    try {
      await addCookbookPost(formData).unwrap();
      setType("");
      setTitle("");
      setContent("");
      setFormError("");
      setOpen();
      console.log("Post added");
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
      <DialogTrigger asChild>
        <Button variant="outline">Add Post</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
        </DialogHeader>

        {/* Type Selector */}
        <div className="mt-4">
          {formError && <p className="text-destructive">{formError}</p>}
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
            { isLoading ? 'Posting...' : 'Post'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddPostModal;
