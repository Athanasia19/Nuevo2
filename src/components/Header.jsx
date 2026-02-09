import image from '../assets/images/Nuevo_2.png';
import RecipeButton from '../components/button/RecipeButton';
import { Link } from 'react-router-dom';

const Header = () => {

  return (
    <div className="flex flex-row px-5 py-3 items-center justify-between border-b">
      <div className="flex flex-row items-center gap-2">
        <img src={image} alt="Nuevo Logo" className="h-10 w-10" />
        <h1 className="text-2xl font-bold">Nuevo</h1>
      </div>
      <nav>
        <ul className="flex flex-row items-center gap-10">
          <li className="font-medium">Home</li>
          <li className="font-medium">Favorites</li>
          <li className="font-medium">Manage</li>
          <li className="font-medium">
            <RecipeButton style="bg-black text-white py-3 px-5 rounded-4xl">
              <Link to="/add">
                Add Recipe
              </Link>
            </RecipeButton>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
