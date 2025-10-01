import { useSetFavoriteMutation } from "@/api/apiSlice";

interface Props {
    recipeId: string,
    userId: string,
}

export const useSetFavorite = () => {
    const [ setFavorite ] = useSetFavoriteMutation();

    const handleSetFavorite = async({recipeId, userId}: Props) => {
        try {
            await setFavorite({userId: userId, recipeId: recipeId}).unwrap();
        } catch (err) {
            console.error(err);
        }
    };

    return handleSetFavorite;
}