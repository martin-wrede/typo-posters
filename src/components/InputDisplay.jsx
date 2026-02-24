import React, { useState } from 'react';
import './InputDisplay.css';

const InputDisplay = () => {
    const [inputValue, setInputValue] = useState('');

    // Load all images from the images directory eagerly
    const images = import.meta.glob('../images/*.jpg', { eager: true });

    const getImageUrl = (char) => {
        // Construct the path key for glob lookup
        // Convert char to lowercase to match file naming convention (type-a.jpg, type-b.jpg, etc.)
        const lowerChar = char.toLowerCase();
        const path = `../images/${lowerChar}.jpg`;
        const imageModule = images[path];
        return imageModule ? imageModule.default : null;
    };

    const handleChange = (event) => {
        setInputValue(event.target.value);
    };

    const charCount = inputValue.replace(/\s/g, '').length;
    const totalPrice = charCount * 25;

    return (
        <div className="input-display-container">
            <h2>Input Display</h2>
            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Type numbers 0-9 or letters A-Z..."
                className="input-field"
            />
            <div className="display-area">
                <h3>Result:</h3>
                <div className="image-row">
                    {inputValue.split('').map((char, index) => {
                        const imgSrc = getImageUrl(char);
                        return imgSrc ? (
                            <img key={index} src={imgSrc} alt={char} className="char-image" />
                        ) : (
                            <span key={index} className="char-placeholder">{char}</span>
                        );
                    })}
                </div>
                {charCount > 0 && (
                    <div className="price-calculation">
                        <p>{charCount} x 25 Euro = <strong>{totalPrice} Euro</strong></p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InputDisplay;
