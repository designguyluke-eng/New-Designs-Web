import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-full overflow-hidden group";
  
  const variants = {
    primary: "bg-white text-black hover:bg-gray-100 shadow-[0_0_20px_-5px_rgba(255,255,255,0.4)]",
    secondary: "bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40 backdrop-blur-md",
    outline: "border border-primary text-primary hover:bg-primary/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-500 skew-x-12" />
      )}
    </button>
  );
};

export const Section: React.FC<{
  children: React.ReactNode;
  id?: string;
  className?: string;
}> = ({ children, id, className = "" }) => (
  <section id={id} className={`py-20 md:py-32 relative overflow-hidden ${className}`}>
    <div className="container mx-auto px-6 relative z-10">
      {children}
    </div>
  </section>
);

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}> = ({ children, className = "", hoverEffect = true }) => (
  <div className={`glass-panel rounded-2xl p-6 md:p-8 transition-all duration-500 border border-white/5 ${hoverEffect ? 'hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(100,100,255,0.15)]' : ''} ${className}`}>
    {children}
  </div>
);

export const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide uppercase text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
    {children}
  </span>
);

export const SectionHeader: React.FC<{
  title: string;
  subtitle: string;
  badge?: string;
  center?: boolean;
}> = ({ title, subtitle, badge, center = false }) => (
  <div className={`mb-16 ${center ? 'text-center' : 'max-w-2xl'}`}>
    {badge && <Badge>{badge}</Badge>}
    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
      {title}
    </h2>
    <p className="text-lg text-slate-400 leading-relaxed">
      {subtitle}
    </p>
  </div>
);
