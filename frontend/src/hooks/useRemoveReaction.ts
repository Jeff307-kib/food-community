import { useRemoveReactionMutation } from "@/api/apiSlice";

interface Props {

  postId: string;
}

export const useRemoveReaction = ({postId}: Props) => {
  const [removeReaction] = useRemoveReactionMutation();

  const handleGiveReaction = async () => {
    try {
        const formData = new FormData();

        formData.append("postId", postId);

        await removeReaction(formData).unwrap();
    } catch (err) {
        console.error(err);
    }
  };

  return handleGiveReaction;
};
