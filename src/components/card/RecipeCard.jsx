import { Link, useLocation } from 'react-router-dom';
import { FaStar, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa6";
import RecipeButton from '../button/RecipeButton';
import { FiEdit2 } from "react-icons/fi";
import { LuTrash2 } from "react-icons/lu";

const RecipeCard = ({ recipes, setRecipes, setOpen, setSelected }) => {
    const location = useLocation();

    const handleFavorite = (id) => {

        const datas = [...recipes];
        const index = datas.findIndex((data) => data.id === id);

        datas[index]['favorite'] = !datas[index]['favorite'];

        setRecipes(datas);
    };

    const handleDelete = (id) => {
        const deletedRecipe = recipes.filter(rec => rec.id != id);
        setRecipes(deletedRecipe);
    };

    return (
        <>
            {
                recipes ?
                    recipes.map((recipe) => {
                        return (
                            <div key={recipe.id} className="w-60 bg-[#F7F7F7] p-3 shadow-md drop-shadow-md rounded-2xl">
                                {
                                    location.pathname == "/update" &&
                                    <div className="relative z-20">
                                        <RecipeButton
                                            style="absolute bg-white p-1.5 top-1.5 right-10 rounded-2xl"
                                            onClick={() => {
                                                setOpen(true)
                                                setSelected(recipe)
                                            }}>
                                            <FiEdit2 />
                                        </RecipeButton>
                                        <RecipeButton
                                            style="absolute bg-white p-1.5 top-1.5 right-1.5 rounded-2xl"
                                            onClick={() => handleDelete(recipe.id)}>
                                            <LuTrash2 />
                                        </RecipeButton>
                                    </div>
                                }
                                <img src={recipe.image} alt={recipe.name} className="w-60 h-35 object-cover rounded-xl" />
                                <div className="flex flex-row items-center justify-between py-1">
                                    <div className="flex flex-row items-center gap-2">
                                        <h2 className="font-bold">{recipe.name}</h2>
                                        <div className="flex flex-row items-center justify-center">
                                            <FaStar className="text-yellow-400 fill w-3 h-3" />
                                            <FaStar className="text-yellow-400 fill w-3 h-3" />
                                            <FaStar className="text-yellow-400 fill w-3 h-3" />
                                            <FaStar className="text-yellow-400 fill w-3 h-3" />
                                            <FaRegStar className="text-yellow-400 fill w-3 h-3" />
                                        </div>
                                    </div>
                                    <RecipeButton onClick={() => handleFavorite(recipe.id)}>
                                        {
                                            recipe.favorite ?
                                                <FaHeart className="text-red-600 fill" />
                                                :
                                                <FaRegHeart />
                                        }
                                    </RecipeButton>
                                </div>
                                <p className="text-xs line-clamp-3">
                                    {recipe.description}
                                </p>
                                <div className="flex flex-row items-center justify-between pt-2">
                                    <p className="text-xs text-[#575757]">{recipe.ingredients.length} Ingredients</p>
                                    <RecipeButton style="bg-black text-white text-xs py-1 px-4 rounded-2xl">
                                        <Link to={`/recipe/${recipe.name.replace(/\s+/g, "-").toLowerCase()}`}>
                                            See More
                                        </Link>
                                    </RecipeButton>
                                </div>
                            </div >
                        )
                    }) :
                    <p className="flex text-gray-600 items-center justify-center">No Recipe data found.</p>
            }
        </>
    );
}

export default RecipeCard;
