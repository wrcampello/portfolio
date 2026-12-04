import Image from "next/image";
import MeshBackground from "@/components/MeshBackground";
import Navbar from "@/components/Navbar";
import {
  InteractiveProfilePhoto,
  TypewriterName,
} from "@/components/HeroInteractive";

const TECHNOLOGIES = ["PHP", "Python", "WordPress", "Laravel"] as const;
const STUDYING = ["JavaScript", "React", "Next.js", "Vite"] as const;

const TIMELINE = [
  {
    title: "Início na Web",
    subtitle: "+22 anos de carreira",
    description:
      "Desenvolvimento de sites institucionais e sistemas em PHP, HTML e CSS.",
  },
  {
    title: "Omelete & PointNerd",
    subtitle: "Portais de alto tráfego",
    description:
      "Atuação em grandes portais de conteúdo com foco em performance e SEO.",
  },
  {
    title: "Brasil & Exterior",
    subtitle: "Projetos sob medida",
    description:
      "Sites institucionais e aplicações personalizadas em PHP, WordPress e Laravel.",
  },
  {
    title: "Rede São Camilo SP",
    subtitle: "Portais & Stack Moderna",
    description:
      "Portais hospitalares e evolução constante com JavaScript, React e Next.js.",
  },
] as const;

const PROJECTS = [
  {
    title: "Hospital São Camilo",
    description:
      "Site institucional desenvolvido em PHP, HTML, CSS utilizando CMS WP com design moderno e foco em acessibilidade e experiência do usuário.",
    image: "/hsc.jpg",
    url: "https://hospitalsaocamilosp.org.br/",
  },
  {
    title: "Pacotes Particulares",
    description:
      "Sistema de gerenciamento de valores para contratações de cirurgias desenvolvido em PHP e WordPress.",
    image: "/pacote.jpg",
    url: "https://procedimentosmedicosgerenciados.hospitalsaocamilosp.org.br/",
  },
  {
    title: "Guia Farmacêutico São Camilo",
    description:
      "Guia farmacêutico da rede de hospitais São Camilo desenvolvido em PHP e WordPress.",
    image: "/guia.jpg",
    url: "https://guiafarmaceutico.hospitalsaocamilosp.org.br/",
  },
  {
    title: "Outubro Rosa e Novembro Azul",
    description:
      "Landing page para campanha de conscientização Outubro Rosa e Novembro Azul desenvolvida em PHP e WordPress.",
    image: "/rosaazul.jpg",
    url: "https://hospitalsaocamilosp.org.br/outubroenovembro/",
  },
  {
    title: "Carabaça e Laguna Advocacia",
    description:
      "Portal institucional para escritório de advocacia desenvolvido em PHP e WordPress.",
    image: "/carabaca.jpg",
    url: "http://carabacaelaguna.com.br/",
  },
  {
    title: "Oncologia São Camilo",
    description:
      "Portal dedicado à área de Oncologia da Rede São Camilo de São Paulo desenvolvido em PHP e WordPress.",
    image: "/oncologia.jpg",
    url: "https://hospitalsaocamilosp.org.br/oncologia/",
  },
] as const;

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Header/Menu Superior */}
      <Navbar />

      {/* Sidebar Fixa - Horizontal no mobile, Vertical no desktop */}
      <aside className="fixed bottom-0 left-0 right-0 md:left-0 md:top-0 md:bottom-auto md:right-auto h-16 md:h-screen w-full md:w-16 bg-zinc-950/85 md:bg-zinc-950/50 backdrop-blur-md flex flex-row md:flex-col items-center justify-center gap-4 md:gap-5 z-40 border-t md:border-t-0 md:border-r border-white/[0.08]">
        <a
          href="https://www.linkedin.com/in/wilson-ramires-20aa701ab/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="w-10 h-10 flex items-center justify-center bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
        <a
          href="https://github.com/wrcampello"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="w-10 h-10 flex items-center justify-center bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </a>
        <a
          href="mailto:stremon@msn.com"
          aria-label="Email"
          className="w-10 h-10 flex items-center justify-center bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-red-600 hover:border-red-500 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </a>
        <a
          href="https://www.instagram.com/wil_campll/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-10 h-10 flex items-center justify-center bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-pink-600 hover:border-pink-500 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
        <a
          href="https://www.facebook.com/ramires.vivid"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="w-10 h-10 flex items-center justify-center bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:text-white hover:bg-blue-500 hover:border-blue-400 rounded-xl transition-all duration-300 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </a>
      </aside>

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center px-4 md:px-16 md:pl-24 pt-20 pb-24 md:pb-0 overflow-hidden"
      >
        <MeshBackground variant="hero" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Texto fiel ao original */}
          <div className="space-y-4 md:space-y-5 animate-fadeIn text-center md:text-left">
            <p className="text-base md:text-xl text-zinc-400 font-light">
              Olá, eu sou o
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight">
              <TypewriterName />
            </h1>
            <p className="text-lg md:text-2xl text-zinc-200 font-light">
              Desenvolvedor Web
            </p>
            <p className="text-sm md:text-lg text-zinc-400">
              Maringá - Paraná
            </p>
            <p className="text-sm md:text-lg text-zinc-400 max-w-lg leading-relaxed mx-auto md:mx-0">
              Desde sempre curioso, constante aprendiz e apaixonado por
              tecnologia
            </p>
          </div>

          {/* Foto com Gradiente */}
          <InteractiveProfilePhoto />
        </div>
      </section>

      {/* Sobre Section */}
      <section
        id="sobre"
        className="min-h-screen py-16 md:py-24 px-4 md:px-16 md:pl-24 pb-24 md:pb-24 bg-gradient-to-b from-[#050505] via-zinc-950 to-[#050505]"
      >
        <div className="max-w-6xl mx-auto space-y-20">
          <div>
            <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-8 md:mb-12 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              Sobre Mim
            </h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-4 md:space-y-6">
                <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                  Desenvolvedor web com mais de 22 anos de experiência,
                  especializado em PHP e WordPress. Trabalho criando sites e
                  portais com foco em performance e boa experiência do usuário.
                </p>
                <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                  Ao longo da carreira, desenvolvi projetos para empresas no
                  Brasil e exterior, desde sites institucionais até aplicações
                  personalizadas.
                </p>
                <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                  Trabalhei nos portais{" "}
                  <span className="text-emerald-400 font-semibold">Omelete</span>{" "}
                  e PointNerd e Portais da Rede São Camilo SP.
                </p>
                <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                  <span className="text-emerald-400 font-semibold">
                    Atualmente estudando JavaScript
                  </span>
                  , React, Next.js e Vite.
                </p>
              </div>

              <div id="skills" className="space-y-6 scroll-mt-24">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-green-400 mb-3 md:mb-4">
                    Tecnologias
                  </h3>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    {TECHNOLOGIES.map((tech) => (
                      <div
                        key={tech}
                        className="p-3.5 md:p-4 bg-zinc-900/60 backdrop-blur-sm rounded-xl border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/10"
                      >
                        <p className="font-semibold text-center text-sm md:text-base text-zinc-100">
                          {tech}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-emerald-400 mb-3 md:mb-4">
                    Estudando...
                  </h3>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    {STUDYING.map((tech) => (
                      <div
                        key={tech}
                        className="p-3.5 md:p-4 bg-zinc-900/60 backdrop-blur-sm rounded-xl border border-emerald-500/20 hover:border-emerald-400/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/10"
                      >
                        <p className="font-semibold text-center text-sm md:text-base text-zinc-100">
                          {tech}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline enxuta para o link do menu */}
          <div id="timeline" className="scroll-mt-24">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 md:mb-8 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              Timeline
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {TIMELINE.map((item) => (
                <div
                  key={item.title}
                  className="p-5 bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-white/[0.08] hover:border-emerald-500/35 transition-all duration-300"
                >
                  <p className="text-xs font-medium text-emerald-400 mb-1">
                    {item.subtitle}
                  </p>
                  <h4 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projetos Section */}
      <section
        id="projetos"
        className="min-h-screen py-16 md:py-24 px-4 md:px-16 md:pl-24 pb-24 md:pb-24 bg-[#050505]"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-8 md:mb-12 bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
            Projetos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="group relative bg-zinc-900/45 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/[0.08] hover:border-emerald-500/45 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-500/15"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/[0.07] to-emerald-600/[0.07] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative p-6 space-y-4 flex flex-col h-full">
                  <div className="w-full h-44 bg-zinc-900 rounded-xl overflow-hidden border border-white/[0.06]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={176}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-all duration-300 group-hover:translate-x-1.5 pt-1"
                  >
                    Ver projeto →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section
        id="contato"
        className="relative min-h-screen py-16 md:py-24 px-4 md:px-16 md:pl-24 pb-28 md:pb-24 flex items-center overflow-hidden"
      >
        <MeshBackground variant="contact" />

        <div className="relative z-10 max-w-4xl mx-auto text-center w-full">
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-6 md:mb-8 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Vamos Trabalhar Juntos?
          </h2>
          <p className="text-base md:text-xl text-zinc-400 mb-8 md:mb-12 max-w-2xl mx-auto">
            Estou sempre aberto a novos projetos e oportunidades. Entre em
            contato!
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href="mailto:stremon@msn.com"
              className="group px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold hover:from-green-500 hover:to-emerald-500 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/30"
            >
              <span className="flex items-center justify-center gap-2">
                Enviar Email
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </span>
            </a>
            <a
              href="https://drive.google.com/file/d/1rlnKDBJIzQTOwkdNI7hp1zGZnZaUsdyU/view"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-emerald-500/50 bg-white/[0.02] backdrop-blur-sm rounded-xl font-semibold hover:bg-emerald-500/10 hover:border-emerald-400 transition-all duration-300 hover:-translate-y-0.5"
            >
              Ver Currículo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 md:py-8 px-4 md:px-8 md:pl-24 pb-24 md:pb-8 border-t border-white/[0.08] bg-[#050505]">
        <div className="max-w-6xl mx-auto text-center text-zinc-500">
          <p className="text-sm md:text-base">
            © {currentYear} Wilson Ramires
          </p>
        </div>
      </footer>
    </div>
  );
}
