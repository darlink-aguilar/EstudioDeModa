"use client";
import { motion, Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useState, MouseEvent } from "react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const shouldReduce = useReducedMotion();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setRotate({
      x: -(e.clientY - box.top - box.height / 2) / 15,
      y: (e.clientX - box.left - box.width / 2) / 15,
    });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
  };

  return (
    <section className="bg-axon-bg min-h-screen text-white flex flex-col justify-between p-6 md:p-12 font-sans select-none overflow-hidden relative">
      
      <nav className="w-full max-w-7xl mx-auto flex justify-between items-center z-30">
        <div className="text-2xl font-black tracking-tighter text-white">AXON</div>
        <div className="flex gap-6 md:gap-10 text-[10px] md:text-xs font-bold tracking-widest text-axon-text-sec">
          <a href="#diseno" className="hover:text-white transition-colors">DISEÑO</a>
          <a href="#features" className="hover:text-white transition-colors">CARACTERÍSTICAS</a>
          <a href="#obtener" className="hover:text-white transition-colors">OBTENER</a>
        </div>
      </nav>

      {/* Grid */}
      <div 
        className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto z-20"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      >
        {/* Lado izquierdo: Texto*/}
        <motion.div 
          className="lg:col-span-7 space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={itemVariants} className="inline-block text-xs font-bold tracking-[0.3em] text-axon-neon">
            LANZAMIENTO 2025
          </motion.span>
          <motion.h1 
            variants={itemVariants}
            className="text-7xl sm:text-8xl lg:text-[110px] font-black tracking-tighter uppercase leading-[0.85] text-white"
          >
            EDM<br />
            <span className="text-axon-neon">X1</span><br />
            PRO
          </motion.h1>
          <motion.p variants={itemVariants} className="text-sm md:text-base text-axon-text-sec max-w-md font-medium leading-relaxed">
            Zapatillas de alto rendimiento diseñadas para quienes van más allá de los límites. Tecnología. Estilo. Velocidad.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <Button variant="neon">DESCUBRIR →</Button>
          </motion.div>
        </motion.div>

        {/* Lado derecho: Calzado Interactivo 3D */}
        <div className="lg:col-span-5 flex justify-center items-center perspective-1000 relative">
          <motion.div
            className="w-full max-w-[400px] aspect-square relative flex items-center justify-center transition-transform duration-200 ease-out"
            style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}
          >
            {/* Sombra interactiva */}
            <div className="absolute bottom-6 w-3/4 h-6 bg-black/80 blur-2xl rounded-full transform scale-95 transition-transform" />
            
            {/* Representación vectorial exacta de la silueta del calzado AXON */}
            <div className="w-80 h-44 border-b-[6px] border-[#E1FF5C] rounded-b-[40px] relative flex flex-col justify-end items-center bg-gradient-to-t from-[#161616] to-transparent p-6 group">
              <div className="absolute inset-x-8 top-0 bottom-4 bg-axon-card/60 rounded-t-full border-t border-zinc-800 flex flex-col gap-2 justify-center items-center">
                <div className="w-16 h-1.5 bg-zinc-700/60 rounded-full" />
                <div className="w-24 h-1.5 bg-zinc-700/60 rounded-full" />
                <div className="w-20 h-1.5 bg-[#E1FF5C] rounded-full animate-pulse" />
              </div>
            </div>
            
            {/* Detalle flotante interactivo */}
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-[#E1FF5C] rounded-full shadow-lg shadow-[#E1FF5C]/40 animate-ping" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}