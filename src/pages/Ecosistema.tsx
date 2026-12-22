import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import residencialImg from "@/assets/hero-solar.jpg";
import agroImg from "@/assets/projects/install4-ground-panels.jpg";
import bipvImg from "@/assets/pergola-solar-render.png";

const entornos = [
  {
    title: "Calculadora Residencial",
    desc: "Un punto de partida para explorar una solución solar en su vivienda. Encontrará una calculadora residencial para obtener una primera orientación antes de realizar un análisis detallado del consumo y del sitio.",
    image: residencialImg,
    alt: "Paneles solares para generación residencial",
    href: "https://calcular.intiwatt.com/",
  },
  {
    title: "AgroSolar",
    desc: "Un espacio dedicado a las necesidades energéticas del campo y de las operaciones aisladas. Encontrará el enfoque de IntiWatt para evaluar generación solar y autonomía según las condiciones de cada actividad.",
    image: agroImg,
    alt: "Instalación fotovoltaica sobre terreno",
    href: "https://agrosolar.intiwatt.com/",
  },
  {
    title: "BiPV · Arquitectura FV",
    desc: "Un entorno para conocer la integración de la generación fotovoltaica en la arquitectura. Encontrará una mirada sobre cómo incorporar energía solar al diseño de edificios, cubiertas y estructuras, considerando su función y su relación con el espacio.",
    image: bipvImg,
    alt: "Visualización de una pérgola con integración fotovoltaica",
    href: "https://bipv.intiwatt.com/",
  },
];

const Ecosistema = () => (
  <>
    <Navbar />
    <main className="pt-16">
      <header className="bg-secondary border-b border-border">
        <div className="container mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-primary font-medium tracking-[0.2em] text-xs uppercase mb-4">Una misma mirada, distintos entornos</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">Ecosistema IntiWatt.</h1>
            <p className="text-muted-foreground mt-6 leading-relaxed max-w-xl">La energía tiene necesidades distintas en una vivienda, en el campo y en la arquitectura. Reunimos aquí nuestros entornos especializados para que pueda explorar el que corresponde a su proyecto.</p>
            <p className="text-muted-foreground mt-4 leading-relaxed max-w-xl">Conozca qué encontrará en cada apartado y acceda a su sitio desde esta página.</p>
          </div>
          <img src={bipvImg} alt="Visualización arquitectónica de una pérgola solar" className="w-full aspect-[4/3] object-cover rounded-xl" />
        </div>
      </header>
      <section className="container mx-auto px-4 py-14 md:py-20">
        <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
          {entornos.map((e, i) => (
            <article key={e.href} className="grid md:grid-cols-2 gap-7 md:gap-12 items-center border-b border-border pb-12 last:border-0 last:pb-0">
              <img src={e.image} alt={e.alt} loading="lazy" className="w-full aspect-[16/10] object-cover object-top rounded-xl" />
              <div>
                <p className="text-primary text-xs tracking-[0.2em] mb-3">0{i + 1}</p>
                <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">{e.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{e.desc}</p>
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                  Explorar {e.title} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Ecosistema;
