import { FaStar, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa6";
import RecipeButton from '../button/RecipeButton';

const RecipeCard = ({ recipes }) => {
    return (
        <>
            {
                recipes ?
                    recipes.map((recipe) => {
                        return (
                            <div className="w-60 h-70 bg-gray-50 shadow-md drop-shadow-md rounded-2xl">
                                <img src={recipe.image} alt={recipe.name} className="w-60 h-35 rounded-xl" />
                                <div className="flex flex-row items-center justify-between px-2 py-1">
                                    <div className="flex flex-row items-center gap-2">
                                        <h2 className="font-bold">{recipe.name}</h2>
                                        <div className="flex flex-row">
                                            <FaStar className="text-yellow-400 fill" />
                                            <FaStar className="text-yellow-400 fill" />
                                            <FaStar className="text-yellow-400 fill" />
                                            <FaStar className="text-yellow-400 fill" />
                                            <FaRegStar className="text-yellow-400 fill" />
                                        </div>
                                    </div>
                                    <button>
                                        {
                                            recipe.favorite ?
                                                <FaHeart className="text-red-600 fill" />
                                                :
                                                <FaRegHeart />
                                        }
                                    </button>

                                </div>
                                <p className="text-xs line-clamp-3 px-2 py-1">
                                    {recipe.description}
                                </p>
                                <div className="flex flex-row items-center justify-between pt-2 px-2">
                                    <p className="text-xs text-gray-600">{recipe.ingredients.length} Ingredients</p>
                                    <RecipeButton style="bg-black text-white py-1 px-4 rounded-2xl">
                                        See More
                                    </RecipeButton>
                                </div>
                            </div>
                        )
                    }) :
                    <p className="flex text-gray-600 items-center justify-center">No Recipe data found.</p>
            }
        </>
    );
}

export default RecipeCard;
