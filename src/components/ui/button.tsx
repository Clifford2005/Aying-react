import React, { useState } from "react";


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      className={`w-full text-left p-3 rounded-xl bg-neutral-800/60 hover:bg-neutral-800 border border-neutral-700/60 text-sm text-neutral-200 transition-colors ${className}`}
    >
      {children}
    </button>
  );
};

export default function ProjectButton() {
  const [message, setMessage] = useState("View Projects");

  const handleClick = () => {
    setMessage("Currently Unavailable");
    // Resets back to "View Projects" after 2 seconds
    setTimeout(() => setMessage("View Projects"), 2000);
  };

  return (
    <button
      onClick={handleClick}
      className="hover:scale-110 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-600/30 active:scale-95"
    >
      {message}
    </button>
  );
}
