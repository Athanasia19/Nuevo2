// import React from 'react';
// import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import RecipeButton from '../button/RecipeButton';
import { IoAddSharp, IoCloseSharp } from "react-icons/io5";

const RecipeForm = ({ title, isOpen, closeModal, formData, setFormData }) => {
    const [ingredients, setIngredients] = useState([]);
    const [instructions, setInstructions] = useState([]);

    const disableScroll = () => {
        const scrollTop = window.scrollY
        const scrollLeft = window.scrollX

        window.onscroll = () => {
            window.scrollTo(scrollLeft, scrollTop)
        };
    };

    const enableScroll = () => {
        window.onscroll = null
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prevState => ({ ...prevState, [name]: value }));
        console.log(formData);
    };

    const handleChangeIngredients = (e) => {
        setIngredients(prevState => ({ ...prevState, name: e.target.value }));
    };

    const handleSubmitIngredients = (e) => {
        const { name } = ingredients;

        setFormData(prevState => ({
            ...prevState,
            ingredients: [
                ...prevState.ingredients, {
                    id: prevState.ingredients.length + 1,
                    name
                }
            ]
        }));
        console.log("ingredients: ", name);

        setIngredients((prevState) => {
            return {
                ...prevState, name: "",
            };
        });
    };

    const handleChangeInstructions = (e) => {
        setInstructions(prevState => ({ ...prevState, description: e.target.value }));
    };

    const handleSubmitInstructions = (e) => {
        const { description } = instructions;

        setFormData(prevState => ({
            ...prevState,
            instructions: [
                ...prevState.instructions, {
                    id: prevState.instructions.length + 1,
                    description
                }
            ]
        }))
        console.log("instruction: ", description);

        setInstructions((prevState) => {
            return {
                ...prevState,
                description: ""
            }
        })
    };

    const handleSubmit  = (e) => {
         
    };

    return (
        <div className={`h-screen fixed inset-0 bg-gray-500/20 items-center justify-center backdrop-blur-sm z-50 ${isOpen ? "flex" : "hidden"} overflow-hidden`}
            onWheel={disableScroll}
        >
            <div className="max-h-[90vh] w-[60vw] flex flex-col bg-gray-50 rounded-2xl gap-y-2 shadow-sm drop-shadow-xl overflow-y-auto">
                <h1 className="font-bold text-xl  px-5 pt-5 pb-2 text-shadow-md">{title}</h1>
                <div className="border-b"></div>
                <section className="pt-2  p-5">
                    <form>
                        <div className="w-full flex flex-col items-center gap-3">
                            <div className="flex flex-row w-full gap-5">
                                <div className="flex flex-col w-full space-y-1">
                                    <label className="font-medium">Recipe Name:</label>
                                    <input
                                        name="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="bg-[#EDEDED] p-2 border border-[#8E8E8E] rounded-sm outline-none"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col w-full space-y-1">
                                    <label className="font-medium">Image URL:</label>
                                    <input
                                        name="image"
                                        type="url"
                                        value={formData.image}
                                        onChange={handleChange}
                                        className="bg-[#EDEDED] p-2 border border-[#8E8E8E] rounded-sm outline-none"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col w-full space-y-1">
                                <label className="font-medium">Description:</label>
                                <input
                                    name="description"
                                    type="text"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="bg-[#EDEDED] p-2 border border-[#8E8E8E] rounded-sm outline-none"
                                    required
                                />
                            </div>
                            <div className="flex flex-col w-full space-y-1">
                                <label className="font-medium">Ingredients:</label>
                                <div className="flex flex-row bg-[#EDEDED] border border-[#8E8E8E] rounded-sm outline-none">
                                    <input
                                        name="ingredients"
                                        type="text"
                                        value={ingredients.name}
                                        onChange={handleChangeIngredients}
                                        className="w-full p-2 outline-none rounded-tl-sm rounded-bl-sm"
                                    />
                                    <RecipeButton
                                        style="p-2 border-l border-[#8E8E8E]"
                                        onClick={handleSubmitIngredients}
                                    >
                                        <IoAddSharp className="w-5 h-5" />
                                    </RecipeButton>
                                </div>
                                <div>
                                    <ul className="flex flex-row flex-wrap items-center gap-1.5 mt-2">
                                        {
                                            formData.ingredients.map((ingredient) => {
                                                return (
                                                    <li key={ingredient.id} className="flex flex-row bg-[#EDEDED] items-center justify-around px-2 border-[1.5px] border-gray-700 rounded-2xl">
                                                        {ingredient.name}
                                                        <RecipeButton style="pl-1.5 mt-0.5" >
                                                            <IoCloseSharp />
                                                        </RecipeButton>
                                                    </li>
                                                )
                                            })
                                        }
                                    </ul>
                                </div>
                            </div>
                            <div className="flex flex-col w-full space-y-1">
                                <label className="font-medium">Instructions:</label>
                                <div className="flex flex-row bg-[#EDEDED] border border-[#8E8E8E] rounded-sm outline-none">
                                    <input
                                        name="instructions"
                                        type="text"
                                        value={instructions.description}
                                        onChange={handleChangeInstructions}
                                        className="w-full p-2 outline-none rounded-tl-sm rounded-bl-sm"
                                    />
                                    <RecipeButton
                                        style="p-2 border-l border-[#8E8E8E]"
                                        onClick={handleSubmitInstructions}
                                    >
                                        <IoAddSharp className="w-5 h-5" />
                                    </RecipeButton>
                                </div>
                                {
                                    formData.ingredients.length > 0 &&
                                    <div className="flex flex-row bg-gray-200 pl-5 mt-2 items-center rounded-md">
                                        <ol className="w-full list-decimal px-3 py-1">
                                            {
                                                formData.instructions.map((instruction) => {
                                                    return (
                                                        <span key={instruction.id} className="w-full flex">
                                                            <li className="w-full flex-row px-3 py-1 items-center justify-between rounded-md">
                                                                {instruction.description}
                                                            </li>
                                                            <RecipeButton className="p-5">
                                                                <IoCloseSharp />
                                                            </RecipeButton>
                                                        </span>
                                                    )
                                                })
                                            }
                                        </ol>
                                    </div>
                                }

                            </div>
                        </div>
                        <div className="flex items-center justify-end gap-2 pt-4">
                            <RecipeButton
                                style="bg-[#EDEDED] border py-2 px-10 rounded-4xl"
                                onClick={() => {
                                    closeModal(false)
                                    enableScroll()
                                }}>
                                Cancel
                            </RecipeButton>
                            <RecipeButton
                                style="bg-black text-white py-2 px-10 rounded-4xl"
                                // onClick={}
                                >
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
