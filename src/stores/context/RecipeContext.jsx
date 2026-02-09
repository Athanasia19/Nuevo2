import {useState, createContext} from 'react';
import Recipe from '../../utilities/recipe';

const RecipesContext = createContext(null)
export { RecipesContext }

const RecipesContextProvider = ({children}) => {
    const [recipes, setRecipes] = useState(Recipe);
    console.log("rec: ",recipes);

    return (
        <RecipesContext value={{recipes, setRecipes}}>
            {children}
        </RecipesContext>
    )
};

export default RecipesContextProvider;



