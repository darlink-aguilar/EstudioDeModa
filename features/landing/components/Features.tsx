"use client";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion"; // Hook personalizado de accesibilidad

// Array de Objetos
const EXPERT_DATA = [
  { id: "01", title: "ULTRA LIVIANA", desc: "Solo 200g gracias a nuestra malla de carbono microperforada. Cada gramo cuenta cuando buscás velocidad." },
  { id: "02", title: "MÁXIMO CONFORT", desc: "Plantilla de memoria cinética que se adapta en tiempo real a la forma de tu pie. Horas de uso sin fatiga." },
  { id: "03", title: "GRIP 360°", desc: "Suela de compuesto multicapa con 400 micropuntos de contacto. Agarre total en superficies irregulares." },
  { id: "04", title: "DURABLE", desc: "Resistencia IP6X al polvo y agua. Materiales testados bajo 10,000km de uso continuo en laboratorio." }
];

export function Features() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="features" className="bg-axon-bg text-white py-32 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
          <h2 className="lg:col-span-7 text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-[0.9]">
            INGENIERÍA<br />SIN COMPROMISO.
          </h2>
          <p className="lg:col-span-5 text-axon-text-sec text-sm font-medium leading-relaxed max-w-sm lg:mt-2">
            Cada componente fue diseñado pensando en rendimiento real. Sin excesos, sin atajos de desarrollo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXPERT_DATA.map((feat, idx) => (
            <motion.div
            // Propiedades de animación para cada tarjeta
              key={feat.id}
              className="p-8 flex flex-col justify-between min-h-[280px] border relative transition-all duration-300 group bg-transparent border-zinc-900 hover:border-zinc-800"
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="flex justify-end items-center">
                <span className="text-[10px] font-black text-zinc-700 tracking-widest">{feat.id}</span>
              </div>
              
              <div>
                <h3 className="text-base font-black tracking-widest mb-3 text-white">
                  {feat.title}
                </h3>
                <p className="text-axon-text-sec text-xs font-medium leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}