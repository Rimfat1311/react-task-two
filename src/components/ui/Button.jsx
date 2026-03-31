import React from 'react';

const Button = ({ children, content, onClick, className='', type = 'button',  disabled = false, ...props }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200 ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      {...props}
      
    >
      {content}
    </button>
  );
};

export default Button;