import { useContext } from "react";
import RecipeCard from "../components/card/RecipeCard";
import { RecipesContext } from '../stores/context/RecipeContext';

const HomePage = () => {
  const { recipes } = useContext(RecipesContext);

  console.log("home: ", recipes);
  return (
    <div className="h-screen p-5">
      <h1 className="text-3xl font-bold">Recipe Lists</h1>
      <div className="flex flex-row gap-5 p-5">
        <RecipeCard recipes={recipes} />
      </div>
    </div>
  );
};

export default HomePage;
