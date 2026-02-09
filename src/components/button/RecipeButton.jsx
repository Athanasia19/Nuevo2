import React from 'react';

const RecipeButton = ({children, onClick, style}) => {
    return (
        <button onClick={onClick} className={style}>
            {children}
        </button>
    );
}

export default RecipeButton;
