import { useContext, useState } from "react";
import RecipeCard from "../components/card/RecipeCard";
import { RecipesContext } from '../stores/context/RecipeContext';

const ManageRecipePage = () => {
    const { recipes } = useContext(RecipesContext);
    const [data, setData] = useState(recipes);

    return (
        <div className="h-screen py-5 px-10">
            <h1 className="text-2xl font-bold">Manage Recipe List</h1>
            <div className="flex flex-row gap-5 py-5">
                <RecipeCard recipes={data} setRecipes={setData} />
            </div>
        </div>
    );
}

export default ManageRecipePage;
