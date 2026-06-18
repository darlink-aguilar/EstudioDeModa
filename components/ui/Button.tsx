"use client"; // Utilizamos Client Components para manejar el estado de las coordenadas del mouse  
import React, { useRef, useState, MouseEvent } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "neon";
    }

    // Estados para manejar las coordenadas del mouse y la referencia al botón
    export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = "", variant = "primary", children, ...props }, ref) => {
        const internalRef = useRef<HTMLButtonElement>(null);
        const [coords, setCoords] = useState({ x: 0, y: 0 });

        const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
        const btn = e.currentTarget.getBoundingClientRect();
        setCoords({
            x: e.clientX - btn.left - btn.width / 2,
            y: e.clientY - btn.top - btn.height / 2
        });
        };

        const handleMouseLeave = () => {
        setCoords({ x: 0, y: 0 });
        };

        // Paleta de estilos base y variantes para el botón
        const baseStyles = "relative font-sans text-xs font-bold tracking-widest uppercase py-4 px-8 transition-all duration-300 select-none overflow-hidden active:scale-98";
        
        const variants = {
        primary: "bg-white text-[#0B0B0B] hover:bg-[#D2FF00] hover:text-black",
        secondary: "bg-transparent border border-zinc-800 text-white hover:border-[#D2FF00] hover:text-axon-neon",
        neon: "bg-[#D2FF00] text-[#0B0B0B] hover:bg-white"
        };

        // Utilizamos el estado para crear un efecto de movimiento basado en la posición del mouse
        return (
        <button
            ref={ref || internalRef}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
            transform: `translate(${coords.x * 0.25}px, ${coords.y * 0.25}px)`,
            }}
            {...props}
        >
            <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
        </button>
        );
    }
);

Button.displayName = "Button";