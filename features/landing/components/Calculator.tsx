"use client";
import { useState, MouseEvent } from "react";

export function Calculator() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // Tarjeta 3D y su rotacion
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    setRotate({
      x: -(e.clientY - box.top - box.height / 2) / 10,
      y: (e.clientX - box.left - box.width / 2) / 10,
    });
  };

  return (
    <section className="bg-axon-bg text-white py-32 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-axon-neon uppercase">INTERACCIÓN 3D</span>
          <h2 className="text-5xl sm:text-6xl font-black tracking-tighter uppercase mt-3 mb-6">
            SENTÍ<br />CADA DETALLE.
          </h2>
          <p className="text-axon-text-sec text-xs md:text-sm max-w-sm font-medium leading-relaxed mb-12">
            Materiales de alto rendimiento combinados con un diseño aerodinámico que te da la ventaja que necesitas. Explora cada ángulo de la suela microperforada.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900">
            <div>
              <div className="text-2xl md:text-3xl font-black text-axon-neon">200G</div>
              <div className="text-[9px] font-bold text-zinc-600 tracking-widest mt-1">PESO TOTAL</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">4K</div>
              <div className="text-[9px] font-bold text-zinc-600 tracking-widest mt-1">COSTURAS</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-axon-neon">IP6X</div>
              <div className="text-[9px] font-bold text-zinc-600 tracking-widest mt-1">RESISTENCIA</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div 
            className="w-full max-w-[380px] aspect-[4/5] bg-axon-card border border-zinc-800 p-8 flex flex-col justify-between items-center relative transition-transform duration-150 ease-out cursor-grab active:cursor-grabbing group"
            style={{
              perspective: 1000,
              transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setRotate({ x: 0, y: 0 })}
          >
            <div className="absolute top-6 right-6 w-2 h-2 bg-[#E1FF5C] rounded-full shadow-md shadow-[#E1FF5C]/50 animate-pulse" />
            
            <div className="my-auto w-full flex justify-center items-center">
              <div className="w-64 h-36 border-b-4 border-[#E1FF5C] rounded-b-[30px] bg-gradient-to-t from-black/40 to-transparent flex items-center justify-center">
                <span className="text-[9px] font-bold text-zinc-700 tracking-[0.2em]">SISTEMA DE AMORTIGUACIÓN</span>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-black tracking-wider text-white">AXON X1 PRO</h3>
              <p className="text-[9px] font-bold text-axon-text-sec tracking-[0.3em] uppercase mt-2">
                MUEVE EL MOUSE ↕
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}