import { useUnSetFavoriteMutation } from "@/api/apiSlice";

interface Props {
    recipeId: string,
    userId: string,
}


export const useUnSetFavorite = () => {
    const [ unsetFavorite ] = useUnSetFavoriteMutation();

    const handleUnSetFavorite = async({recipeId, userId}: Props) => {
        try {
            await unsetFavorite({userId: userId, recipeId: recipeId}).unwrap();
        } catch (err) {
            console.error(err);
        }
    }

    return handleUnSetFavorite;
}