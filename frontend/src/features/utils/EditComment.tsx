import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useEditCommentMutation } from "@/api/apiSlice";
import { useEditCookbookCommentMutation } from "@/api/apiSlice";

interface EditCommentProps {
  label: string;
  open: boolean;
  setOpen: () => void;
  initialText: string;
  commentId: string;
}

const EditComment = ({
  label,
  open,
  setOpen,
  initialText,
  commentId,
}: EditCommentProps) => {
  const [text, setText] = useState(initialText);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const [editRecipeComment] = useEditCommentMutation();
  const [editCookbookComment] = useEditCookbookCommentMutation();

  const handleSave = async () => {
    if (!text.trim()) {
      setFormError("Comment Text cannot be empty!");
      return;
    }

    const formData = new FormData();
    try {
      formData.append("comment", text);
      formData.append("comment_id", commentId);

      setLoading(true);
      if (label === "recipe") {
        editRecipeComment(formData);
      } else if (label === "cookbook") {
        console.log("Cookbook comment edited!");
        editCookbookComment(formData);
      } else {
        console.error(`Unknown label type: ${label}`);
        throw new Error(`Unsupported comment type: ${label}`);
      }
      setOpen();
    } catch (err) {
      console.error(err);
      if (err && typeof err === "object" && "data" in err) {
        const typedErr = err as { data?: { error?: string } };
        setFormError(typedErr.data?.error || "Something went wrong!");
      } else {
        setFormError("Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Comment</DialogTitle>
        </DialogHeader>
        {formError && <p className="text-destructive">{formError}</p>}

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2"
          placeholder="Edit your comment..."
        />

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen()}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className="bg-food text-white hover:bg-food/90"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditComment;
