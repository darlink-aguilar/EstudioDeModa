"use client";

import React from 'react';
import { motion } from 'framer-motion';

export function CTA() {
    return (
        <section 
        id="cta" 
        className="relative overflow-hidden text-center py-32 px-8 md:px-16"
        style={{ backgroundColor: '#E1FF5C' }} // Color Amarillo Neón exacto
        >
        {/* Texto de fondo gigante 'AXON' con baja opacidad */}
        <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-extrabold tracking-tighter select-none pointer-events-none whitespace-nowrap z-0 uppercase"
            style={{ fontSize: '28vw', color: 'rgba(0, 0, 0, 0.04)', fontFamily: 'sans-serif' }}
        >
            AXON
        </div>

        {/* Contenido principal */}
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-[#0B0B0B]">
            <span className="text-xs tracking-[0.25em] uppercase opacity-60 mb-6 font-semibold">
            Disponible ahora
            </span>
            
            <h2 className="text-5xl sm:text-7xl lg:text-8xl leading-[0.95] font-black mb-6 tracking-tight max-w-3xl">
            TU PRÓXIMO<br />MOVIMIENTO<br />EMPIEZA AQUÍ.
            </h2>
            
            <p className="text-base font-normal opacity-80 max-w-lg mb-12 leading-relaxed">
            Únete a los primeros en tener las AXON X1 Pro. Stock limitado de lanzamiento.
            </p>

            {/* Botón interactivo oscuro */}
            <motion.a 
            href="#hero" 
            className="inline-flex items-center gap-3 bg-[#0B0B0B] text-[#E1FF5C] px-10 py-4 text-xs font-bold tracking-widest uppercase transition-colors duration-300 hover:bg-black hover:text-white"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            >
            <span>Obtener las tuyas</span>
            <span className="text-base font-medium">→</span>
            </motion.a>
        </div>
        </section>
    );
    }