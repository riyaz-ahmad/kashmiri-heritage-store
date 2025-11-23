import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-2 rounded-md font-bold transition-all duration-300 shadow-md hover:shadow-lg active:scale-95";

    const variants = {
        primary: "bg-primary text-white hover:bg-orange-600",
        secondary: "bg-secondary text-white hover:bg-brown-800",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
