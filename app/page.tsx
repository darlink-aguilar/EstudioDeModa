// Importamos las interfaces
import { Hero } from "@/features/landing/components/Hero";
import { Features } from "@/features/landing/components/Features";
import { Calculator } from "@/features/landing/components/Calculator";
import { Newsletter } from "@/features/landing/components/Newsletter";
import { CTA } from '@/features/landing/components/CTA';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0B0B0B] text-white antialiased overflow-x-hidden selection:bg-[#D2FF00] selection:text-black">
      {/* Orden de los componentes  */}
      <Hero />
      <Calculator />
      <Features />
      <CTA />
      <Newsletter />
    </main>
  );
}