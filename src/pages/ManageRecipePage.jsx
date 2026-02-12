import { useContext, useState } from "react";
import { useLocation } from 'react-router-dom';
import RecipeCard from "../components/card/RecipeCard";
import { RecipesContext } from '../stores/context/RecipeContext';
import RecipeForm from "../components/form/RecipeForm";

const ManageRecipePage = () => {
    const { recipes } = useContext(RecipesContext);
    const [data, setData] = useState(recipes);
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState();

    const handleUpdate = (e) => {
        e.preventDefault()

        const {
            id,
            name,
            image,
            description,
            ingredients,
            instructions,
            favorite } = selected;

        setSelected(
            recipes.map((recipe) => {
                if (recipe.id === id) {
                    return {
                        id,
                        name,
                        image,
                        description,
                        ingredients,
                        instructions,
                        favorite
                    }
                } else {
                    return { ...recipe };
                }
            }),
        )
    };

    return (
        <div className="h-screen py-5 px-10">
            <h1 className="text-2xl font-bold">Manage Recipe List</h1>
            <div className="flex flex-row gap-5 py-5">
                <RecipeCard
                    recipes={data}
                    setRecipes={setData}
                    setOpen={setOpen}
                    setSelected={setSelected}
                />
            </div>
            {
                selected &&
                <RecipeForm
                    title="Update Recipe"
                    isOpen={open}
                    closeModal={() => setOpen(false)}
                    formData={selected}
                    setFormData={setSelected}
                    onClick={handleUpdate}
                />
            }

        </div>
    );
}

export default ManageRecipePage;
