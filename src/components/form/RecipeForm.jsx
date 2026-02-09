import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeButton from '../button/RecipeButton';

const RecipeForm = ({ title }) => {
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prevState => ({ ...prevState, [name]: value }));
        console.log(formData);
    };

    return (
        <div className="flex flex-col items-center justify-center">
            <div className="flex flex-col w-[50vw] p-5 border bg-gray-50 rounded-2xl gap-y-2">
                <h1 className="font-bold text-xl">{title}</h1>
                <div className="border-b"></div>
                <section className="pt-2">
                    <form>
                        <div className="w-full flex flex-col items-center gap-3">
                            <div className="flex flex-row w-full gap-5">
                                <div className="flex flex-col w-full">
                                    <label>Recipe Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        onChange={handleChange}
                                        className="p-1 border rounded-lg"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col w-full">
                                    <label>Image URL</label>
                                    <input
                                        name="image"
                                        type="url"
                                        className="p-1 border rounded-lg"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col w-full">
                                <label>Description</label>
                                <input
                                    name="description"
                                    type="text"
                                    className="p-1 border rounded-lg"
                                    required
                                />
                            </div>
                            <div className="flex flex-col w-full">
                                <label>Ingredients</label>
                                <input
                                    name="ingredients"
                                    type="text"
                                    className="p-1 border rounded-lg"
                                />
                            </div>
                            <div className="flex flex-col w-full">
                                <label>Instructions</label>
                                <input
                                    name="instructions"
                                    type="text"
                                    className="p-1 border rounded-lg"
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-end gap-2 pt-4">
                            <RecipeButton
                                style="bg-gray-50 border py-3 px-5 rounded-4xl"
                                onClick={() => navigate(-1)}>
                                Cancel
                            </RecipeButton>
                            <RecipeButton
                                style="bg-black text-white py-3 px-5 rounded-4xl">
                                Submit
                            </RecipeButton>
                        </div>
                    </form>
                </section>
            </div>
        </div >
    );
}

export default RecipeForm;
