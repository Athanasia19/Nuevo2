import { useState } from 'react';
import { Link } from 'react-router-dom';
import image from '../assets/images/Nuevo_2.png';
import RecipeButton from '../components/button/RecipeButton';
import RecipeForm from './form/RecipeForm';

const Header = () => {
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    description: "",
    ingredients: [],
    instructions: [],
    favorite: false,
  });

  return (
    <div className="flex flex-row px-5 py-3 items-center justify-between border-b">
      <Link to="/" className="flex flex-row items-center gap-2">
        <img src={image} alt="Nuevo Logo" className="h-10 w-10" />
        <h1 className="text-2xl font-bold">Nuevo</h1>
      </Link>
      <nav>
        <ul className="flex flex-row items-center gap-10">
          <li>
            <Link to="/" className="font-medium">Home</Link>
          </li>
          <li>
            <Link to="/favorite" className="font-medium">Favorites</Link>
          </li>
          <li>
            <Link to="/update" className="font-medium">Manage</Link>
          </li>
          <li className="font-medium">
            <RecipeButton style="bg-black text-white py-3 px-5 rounded-4xl"
              onClick={() => setOpen(true)}>
              Add Recipe
            </RecipeButton>
          </li>
        </ul>
      </nav>
      <RecipeForm
        title="Add Recipe"
        isOpen={open}
        closeModal={() => setOpen(false)}
        formData={formData}
        setFormData={setFormData} />
    </div>
  );
};

export default Header;
