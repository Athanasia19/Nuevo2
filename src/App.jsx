import "./styles/global.css";
import { HashRouter as Router, Routes, Route, HashRouter } from "react-router-dom";
import RecipesContextProvider from './stores/context/RecipeContext.jsx'
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/HomePage.jsx";
import Favorite from "./pages/FavoriteListPage.jsx";
import RecipeDetails from "./pages/RecipeDetailsPage.jsx";
// import AddRecipePage from "./pages/AddRecipePage.jsx";
import ManageRecipePage from "./pages/ManageRecipePage.jsx";
import UpdateRecipePage from "./pages/UpdateRecipePage.jsx";


const App = () => {
  return (
    <RecipesContextProvider>
      <HashRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="/favorite" element={<Favorite />} />
              {/* <Route path="/recipe/:id" element={<RecipeDetails data={recipes}/>} /> */}
              <Route
                path="/recipe/:slug"
                element={<RecipeDetails />}
              />
              {/* <Route path="/add" element={<AddRecipePage />} /> */}
              <Route path="/update" element={<ManageRecipePage />} />
              <Route path="/update/:id" element={<UpdateRecipePage />} />

            </Route>
          </Routes>
        </HashRouter>
    </RecipesContextProvider>
  );
};
export default App;
