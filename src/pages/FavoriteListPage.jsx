import { useContext } from "react";
import RecipeCard from "../components/card/RecipeCard";
import { RecipesContext } from '../stores/context/RecipeContext';

const FavoriteListPage = () => {
  const { recipes, setRecipes } = useContext(RecipesContext);

  return (
    <div className="h-screen py-5 px-10">
      <h1 className="text-2xl font-bold">Favorite List</h1>
      <div className="flex flex-row gap-5 py-5">
        <RecipeCard recipes={recipes} setRecipes={setRecipes}/>
      </div>
    </div>
  );
};

export default FavoriteListPage;
