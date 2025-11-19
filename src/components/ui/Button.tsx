
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  // Base: relative for effects, font settings for clarity, rounded-full for modern friendly look
  const baseStyles = "relative overflow-hidden group px-8 py-3 rounded-full font-bold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    // Primary: Brand Gold Gradient background, Navy Text (High Contrast)
    primary: "bg-gradient-to-r from-brand-gold to-[#d4a017] text-brand-dark shadow-lg hover:shadow-brand-gold/40 hover:-translate-y-1 border border-transparent",
    
    // Outline: Gold Border, Navy/White Text depending on mode
    outline: "border-2 border-brand-gold text-brand-dark dark:text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-colors",
    
    // Ghost: Subtle for secondary actions
    ghost: "text-brand-dark dark:text-slate-300 hover:text-brand-gold dark:hover:text-brand-gold hover:bg-brand-dark/5 dark:hover:bg-white/5",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Shine Effect Overlay */}
      <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out] pointer-events-none"></span>
      
      {/* Content Wrapper */}
      <span className="relative flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};
