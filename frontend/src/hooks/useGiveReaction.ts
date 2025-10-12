import { useGiveReactionMutation } from "@/api/apiSlice";

interface Props {
  postId: string;
}

export const useGiveReaction = ({postId}: Props) => {
  const [giveReaction] = useGiveReactionMutation();

  const handleGiveReaction = async () => {
    try {
        const formData = new FormData();

        formData.append("postId", postId);

        await giveReaction(formData).unwrap();
    } catch (err) {
        console.error(err);
    }
  };

  return handleGiveReaction;
};
