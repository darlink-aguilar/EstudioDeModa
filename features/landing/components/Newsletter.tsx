"use client";
import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "success">("idle");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (email.trim()) {
        setStatus("success");
        setEmail("");
        }
    };

    return (
        <section className="bg-axon-bg py-24 px-6 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto bg-axon-card border border-zinc-800 p-8 md:p-16 text-center relative overflow-hidden">
            
            {/* Decorativo de fondo */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#D2FF00]/5 rounded-full blur-[80px] pointer-events-none" />

            {status === "idle" ? (
            <div className="max-w-xl mx-auto space-y-6">
                <span className="text-[10px] font-bold tracking-[0.3em] text-axon-neon">COMUNIDAD AXON</span>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase">
                ACCESO ANTICIPADO A DROPS
                </h2>
                <p className="text-axon-text-sec text-xs md:text-sm font-medium">
                Sincroniza tu correo electrónico para recibir notificaciones inmediatas de lanzamientos de stock limitado y ediciones especiales de las X1 Pro.
                </p>
                
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-4">
                <input 
                    type="email"
                    required
                    placeholder="TU DIRECCIÓN DE CORREO"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-axon-bg border border-zinc-800 focus:border-[#D2FF00] text-white text-xs font-bold tracking-widest px-6 py-4 outline-none transition-colors"
                />
                <Button variant="primary" type="submit">SUSCRIBIRME</Button>
                </form>
            </div>
            ) : (
            <div className="space-y-4 py-6">
                <div className="w-12 h-12 bg-[#D2FF00]/10 text-axon-neon rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
                <h3 className="text-xl font-black text-white uppercase">SINCRO COMPLETADA</h3>
                <p className="text-axon-text-sec text-xs max-w-xs mx-auto">Ya formas parte de la lista prioritaria. Te avisaremos antes que al resto del mundo.</p>
            </div>
            )}
        </div>
        {/* Footer */}
        <div className="w-full max-w-7xl mx-auto flex justify-between items-center pt-6 border-t border-zinc-900 text-[10px] font-bold tracking-widest text-axon-text-sec z-30">
            <div>@ 2025 AXON FOOTWEAR</div>
        </div>
        </section>
    );
}