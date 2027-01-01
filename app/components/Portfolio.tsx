"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Chat from "./Chat";

type Lang = "en" | "fr";

type ProjectItem = {
  title: string;
  badge?: string;
  description: string;
  tags: string[];
  images: string[];
  liveHref?: string;
  githubHref?: string;
};

type ExtraWorkItem = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  githubHref?: string;
};

const CONTENT: Record<
  Lang,
  {
    nav: {
      askMe: string;
      projects: string;
      skills: string;
      contact: string;
      cv: string;
    };
    hero: {
      status: string;
      title: string;
      bio: string;
      viewCv: string;
      downloadCv: string;
      github: string;
    };
    bento: {
      assistantEyebrow: string;
      assistantHeading: string;
      assistantSub: string;
      experienceTitle: string;
      experienceItems: { role: string; place: string; detail: string }[];
      focusTitle: string;
      focusItems: string[];
    };
    projects: {
      eyebrow: string;
      heading: string;
      live: string;
      github: string;
      items: ProjectItem[];
      moreTitle: string;
      moreItems: ExtraWorkItem[];
    };
    skills: {
      eyebrow: string;
      heading: string;
      groups: { category: string; items: string[] }[];
    };
    contact: {
      eyebrow: string;
      heading: string;
      email: string;
      copyEmail: string;
      copied: string;
      linkedin: string;
      github: string;
    };
    footer: string;
  }
> = {
  en: {
    nav: {
      askMe: "Ask me",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      cv: "CV",
    },
    hero: {
      status: "Open to work · Marrakech & remote",
      title: "Full Stack Web Developer",
      bio: "I build modern web applications from scratch and integrate LLM APIs (OpenAI, Gemini) into real products—from a production WhatsApp AI agent built with n8n to full-stack platforms in Laravel, React, and Next.js.",
      viewCv: "View CV",
      downloadCv: "Download CV",
      github: "GitHub",
    },
    bento: {
      assistantEyebrow: "Interactive",
      assistantHeading: "Ask my AI assistant",
      assistantSub:
        "Powered by Gemini with conversation memory and a server-side API key.",
      experienceTitle: "Background & Experience",
      experienceItems: [
        {
          role: "Full Stack & AI Developer Intern",
          place: "QuestRides Group · Marrakech",
          detail:
            "Built Velya (WhatsApp AI agent in production) and rebuilt the Just Marrakech tourism platform from scratch.",
        },
        {
          role: "Freelance Web Developer",
          place: "BLOOM Marrakech",
          detail:
            "Designing & building a multilingual (EN/FR/AR) luxury floral platform with WhatsApp ordering.",
        },
        {
          role: "Full Stack Web Development Diploma",
          place: "OFPPT · 2024 – 2026",
          detail:
            "Graduated in Full Stack Web Development + GITEX Africa, DevFest Marrakech & AI Day participant.",
        },
      ],
      focusTitle: "What I bring",
      focusItems: [
        "End-to-end web apps (UI, API, database)",
        "LLM integration (OpenAI & Gemini)",
        "n8n & WhatsApp workflow automation",
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      heading: "Projects & Case Studies",
      live: "Live →",
      github: "GitHub →",
      items: [
        {
          title: "Velya, WhatsApp AI agent",
          badge: "In production",
          description:
            "End-to-end conversational AI agent deployed in production for QuestRides. Orchestrated with n8n workflows, OpenAI models, conversational memory, and webhooks to automate 24/7 customer support on WhatsApp in under 2 seconds.",
          tags: ["n8n", "OpenAI API", "WhatsApp", "Webhooks"],
          images: ["/project/myworkflow.png"],
        },
        {
          title: "BLOOM Marrakech",
          badge: "v1 · in progress",
          description:
            "Bespoke multilingual web platform (EN, FR, AR) for a luxury floral studio in Marrakech. Engineered a custom arrangement & bouquet configurator for riads and private clients with an automated WhatsApp order summary flow.",
          tags: ["Multilingual", "WhatsApp flow", "Client project"],
          images: [
            "/project/homepage-bloom.png",
            "/project/boquet-booking.png",
            "/project/bloom-riadbooking.png",
          ],
          liveHref: "https://bloom-marrakech.bloommarrakech.workers.dev",
        },
        {
          title: "Just Marrakech",
          description:
            "Complete full-stack rebuild of a tourism platform (~95/100 Lighthouse score) featuring a custom admin CMS for activities, excursions, and media, a 6-language translation engine with Arabic RTL support, and a WhatsApp booking funnel.",
          tags: ["Laravel", "React", "Vite", "MySQL"],
          images: [
            "/project/justmaraaaaaaaaaaaa.jpeg",
            "/project/homepage-justmarrakech.jpeg",
            "/project/justmarrakech-activities.jpeg",
          ],
        },
        {
          title: "MoodTracker",
          description:
            "Solo full-stack web app combining user authentication, daily mood logging, personalized music/media recommendations, an emotional analytics dashboard, and a real-time chat room connecting users sharing the same mood.",
          tags: ["PHP", "MySQL", "JavaScript"],
          images: [
            "/project/howareufeelingtodaypage.png",
            "/project/similarsongtourmood.png",
            "/project/chat-topersonwhofeelthesmae.png",
          ],
          githubHref: "https://github.com/codebyghita/mood-tracker",
        },
      ],
      moreTitle: "Hackathons & Open Source",
      moreItems: [
        {
          title: "RAG AI Chatbot — HEEC Hackathon 2026",
          subtitle: "Marrakech · Inter-school competition",
          description:
            "Built the frontend integration and user experience for a retrieval-augmented generation (RAG) chatbot connecting Laravel and OpenAI.",
          tags: ["React", "Laravel", "OpenAI API", "RAG"],
        },
        {
          title: "Guess the Meme — Reddit Hackathon",
          subtitle: "International · September 2025",
          description:
            "Built in 8 days for Reddit's international hackathon with React, Tailwind CSS and the Devvit SDK. The game was not completed in time, but I learned to build on a new platform SDK under a tight deadline.",
          tags: ["React", "Tailwind CSS", "Devvit SDK"],
          githubHref: "https://github.com/codebyghita/guess-game",
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      heading: "Stack & Expertise",
      groups: [
        {
          category: "Frontend",
          items: [
            "React.js",
            "Next.js",
            "Redux",
            "JavaScript (ES6+)",
            "TypeScript",
            "Tailwind CSS",
            "HTML5",
            "CSS3",
          ],
        },
        {
          category: "Backend & Databases",
          items: [
            "PHP 8",
            "Laravel",
            "Python",
            "Node.js",
            "MySQL",
            "MongoDB",
            "REST APIs",
          ],
        },
        {
          category: "AI & Automation",
          items: [
            "LLM APIs (OpenAI, Gemini)",
            "n8n Workflows",
            "Conversational AI Agents",
            "WhatsApp Automation",
            "Webhooks",
            "Server-side API Security",
          ],
        },
        {
          category: "Tools & Methods",
          items: ["Git", "GitHub", "Docker", "UML", "Agile (Scrum)"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's work together.",
      email: "Send Email",
      copyEmail: "Copy Email",
      copied: "Copied ✓",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: "© 2026 Ghita Essafi · Marrakech",
  },
  fr: {
    nav: {
      askMe: "Assistant",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      cv: "CV",
    },
    hero: {
      status: "Disponible · Marrakech et télétravail",
      title: "Développeuse Web Full Stack",
      bio: "Je conçois des applications web modernes et j'intègre des API LLM (OpenAI, Gemini) dans des produits concrets : d'un agent conversationnel en production sur WhatsApp avec n8n jusqu'à des plateformes complètes en Laravel, React et Next.js.",
      viewCv: "Voir le CV",
      downloadCv: "Télécharger CV",
      github: "GitHub",
    },
    bento: {
      assistantEyebrow: "Interactif",
      assistantHeading: "Discutez avec mon assistant IA",
      assistantSub:
        "Propulsé par Gemini avec mémoire de conversation et clé API sécurisée côté serveur.",
      experienceTitle: "Parcours & Expérience",
      experienceItems: [
        {
          role: "Stagiaire Développeuse Full Stack & IA",
          place: "Groupe QuestRides · Marrakech",
          detail:
            "Déploiement de Velya (agent IA WhatsApp en production) et refonte complète de Just Marrakech.",
        },
        {
          role: "Développeuse Web Freelance",
          place: "BLOOM Marrakech",
          detail:
            "Création d'une plateforme multilingue (EN/FR/AR) pour un studio floral avec commande sur WhatsApp.",
        },
        {
          role: "Technicien Spécialisé · Dev Web Full Stack",
          place: "OFPPT · 2024 – 2026",
          detail:
            "Diplômée en Développement Web Full Stack + participation à GITEX Africa, DevFest Marrakech & AI Day.",
        },
      ],
      focusTitle: "Ce que j'apporte",
      focusItems: [
        "Applications web de bout en bout (UI, API, BDD)",
        "Intégration d'API LLM (OpenAI & Gemini)",
        "Automatisation n8n & workflows WhatsApp",
      ],
    },
    projects: {
      eyebrow: "Réalisations",
      heading: "Projets sélectionnés",
      live: "Voir →",
      github: "GitHub →",
      items: [
        {
          title: "Velya, WhatsApp AI agent",
          badge: "En production",
          description:
            "Agent conversationnel IA déployé en production pour QuestRides. Orchestré via des workflows n8n, modèles OpenAI, mémoire de conversation et webhooks pour automatiser le support client 24/7 sur WhatsApp en moins de 2 secondes.",
          tags: ["n8n", "OpenAI API", "WhatsApp", "Webhooks"],
          images: ["/project/myworkflow.png"],
        },
        {
          title: "BLOOM Marrakech",
          badge: "v1 · en cours",
          description:
            "Plateforme web multilingue sur mesure (EN, FR, AR) pour un studio floral à Marrakech, incluant un configurateur de compositions pour riads et clients privés avec récapitulatif de commande envoyé sur WhatsApp.",
          tags: ["Multilingue", "Parcours WhatsApp", "Projet client"],
          images: [
            "/project/homepage-bloom.png",
            "/project/boquet-booking.png",
            "/project/bloom-riadbooking.png",
          ],
          liveHref: "https://bloom-marrakech.bloommarrakech.workers.dev",
        },
        {
          title: "Just Marrakech",
          description:
            "Refonte full-stack complète d'une plateforme touristique (score Lighthouse ~95/100) avec panneau d'administration CMS (activités, excursions, médiathèque), moteur de traduction en 6 langues dont l'arabe RTL et tunnel WhatsApp.",
          tags: ["Laravel", "React", "Vite", "MySQL"],
          images: [
            "/project/justmaraaaaaaaaaaaa.jpeg",
            "/project/homepage-justmarrakech.jpeg",
            "/project/justmarrakech-activities.jpeg",
          ],
        },
        {
          title: "MoodTracker",
          description:
            "Application web full-stack réalisée en solo : authentification sécurisée, suivi d'humeur, recommandations musicales personnalisées, tableau de bord statistique et salon de chat en temps réel entre utilisateurs.",
          tags: ["PHP", "MySQL", "JavaScript"],
          images: [
            "/project/howareufeelingtodaypage.png",
            "/project/similarsongtourmood.png",
            "/project/chat-topersonwhofeelthesmae.png",
          ],
          githubHref: "https://github.com/codebyghita/mood-tracker",
        },
      ],
      moreTitle: "Hackathons & Open Source",
      moreItems: [
        {
          title: "Chatbot IA RAG — Hackathon HEEC 2026",
          subtitle: "Marrakech · Compétition inter-écoles",
          description:
            "Développement du frontend et de l'expérience utilisateur pour un chatbot basé sur le RAG reliant Laravel et OpenAI.",
          tags: ["React", "Laravel", "OpenAI API", "RAG"],
        },
        {
          title: "Guess the Meme — Hackathon Reddit",
          subtitle: "International · Septembre 2025",
          description:
            "Prototype développé en 8 jours pour le hackathon international de Reddit avec React, Tailwind CSS et le SDK Devvit. Le jeu n'a pas été terminé à temps, mais j'ai appris à construire sur le SDK d'une nouvelle plateforme sous contrainte de temps.",
          tags: ["React", "Tailwind CSS", "Devvit SDK"],
          githubHref: "https://github.com/codebyghita/guess-game",
        },
      ],
    },
    skills: {
      eyebrow: "Compétences",
      heading: "Stack & Compétences",
      groups: [
        {
          category: "Frontend",
          items: [
            "React.js",
            "Next.js",
            "Redux",
            "JavaScript (ES6+)",
            "TypeScript",
            "Tailwind CSS",
            "HTML5",
            "CSS3",
          ],
        },
        {
          category: "Backend & Bases de données",
          items: [
            "PHP 8",
            "Laravel",
            "Python",
            "Node.js",
            "MySQL",
            "MongoDB",
            "REST APIs",
          ],
        },
        {
          category: "IA & Automatisation",
          items: [
            "API LLM (OpenAI, Gemini)",
            "Workflows n8n",
            "Agents Conversationnels IA",
            "Automatisation WhatsApp",
            "Webhooks",
            "Clés API côté serveur",
          ],
        },
        {
          category: "Outils & Méthodes",
          items: ["Git", "GitHub", "Docker", "UML", "Agile (Scrum)"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Travaillons ensemble.",
      email: "Envoyer un email",
      copyEmail: "Copier l'email",
      copied: "Copié ✓",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: "© 2026 Ghita Essafi · Marrakech",
  },
};

function ProjectPreview({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];

  return (
    <div className="group relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B]">
      <Image
        src={current}
        alt={`${title} preview ${index + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, 520px"
        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
      />

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev - 1 + images.length) % images.length)
            }
            aria-label="Previous screenshot"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-[#27272A] bg-[#09090B]/85 px-2.5 py-0.5 text-xs text-white transition-colors hover:border-[#FBCFE8]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % images.length)}
            aria-label="Next screenshot"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-[#27272A] bg-[#09090B]/85 px-2.5 py-0.5 text-xs text-white transition-colors hover:border-[#FBCFE8]"
          >
            ›
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-[#09090B]/80 px-2 py-1 backdrop-blur">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Screenshot ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-[#FBCFE8]" : "w-1.5 bg-zinc-600"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleCopyEmail() {
    navigator.clipboard.writeText("ghitaessafi550@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090B] text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-[#27272A]/80 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#"
            translate="no"
            className="notranslate flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          >
            <span className="h-2 w-2 rounded-full bg-[#FBCFE8]" />
            Ghita Essafi
          </a>

          <nav className="flex items-center gap-2.5 sm:gap-6">
            <a
              href="#ask-me"
              className="hidden text-sm text-zinc-400 transition-colors hover:text-[#FBCFE8] md:inline"
            >
              {t.nav.askMe}
            </a>
            <a
              href="#projects"
              className="hidden text-sm text-zinc-400 transition-colors hover:text-[#FBCFE8] md:inline"
            >
              {t.nav.projects}
            </a>
            <a
              href="#skills"
              className="hidden text-sm text-zinc-400 transition-colors hover:text-[#FBCFE8] md:inline"
            >
              {t.nav.skills}
            </a>
            <a
              href="#contact"
              className="hidden text-sm text-zinc-400 transition-colors hover:text-[#FBCFE8] md:inline"
            >
              {t.nav.contact}
            </a>

            {/* Clear EN | FR toggle */}
            <div
              translate="no"
              className="notranslate flex items-center rounded-full border border-[#27272A] bg-[#111114] p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2 py-0.5 transition-colors ${
                  lang === "en"
                    ? "bg-[#FBCFE8] font-semibold text-[#09090B]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2 py-0.5 transition-colors ${
                  lang === "fr"
                    ? "bg-[#FBCFE8] font-semibold text-[#09090B]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                FR
              </button>
            </div>

            <a
              href="/cv-ghita.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#E11D48] px-3.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#be123c] sm:text-sm"
            >
              {t.nav.cv}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="rounded-lg border border-[#27272A] bg-[#111114] px-2 py-1 text-xs text-zinc-300 md:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </nav>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <div className="border-t border-[#27272A] bg-[#09090B] px-4 py-3 md:hidden">
            <div className="flex flex-wrap gap-4 text-sm text-zinc-300">
              <a
                href="#ask-me"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#FBCFE8]"
              >
                {t.nav.askMe}
              </a>
              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#FBCFE8]"
              >
                {t.nav.projects}
              </a>
              <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#FBCFE8]"
              >
                {t.nav.skills}
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#FBCFE8]"
              >
                {t.nav.contact}
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-[1120px] space-y-12 px-5 py-8 sm:px-6 sm:py-10">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111114] px-3 py-1 font-mono text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
              {t.hero.status}
            </div>

            <div className="space-y-2">
              <h1
                translate="no"
                className="notranslate text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                Ghita{" "}
                <span className="font-serif italic font-normal text-[#FBCFE8]">
                  Essafi
                </span>
              </h1>
              <p className="text-lg font-medium text-[#FBCFE8]">
                {t.hero.title}
              </p>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {t.hero.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="/cv-ghita.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#E11D48] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#be123c]"
              >
                {t.hero.viewCv}
              </a>
              <a
                href="/cv-ghita.pdf"
                download="Ghita-Essafi-CV.pdf"
                className="rounded-full border border-[#27272A] bg-[#111114] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-[#FBCFE8] hover:text-white"
              >
                {t.hero.downloadCv}
              </a>
              <a
                href="https://github.com/codebyghita"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#27272A] bg-[#111114] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-[#FBCFE8] hover:text-white"
              >
                {t.hero.github}
              </a>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="w-full max-w-[300px] overflow-hidden rounded-3xl border border-[#FBCFE8]/40 bg-[#111114] p-1.5 shadow-[0_0_32px_rgba(251,207,232,0.12)]">
              <Image
                src="/ghita.jpeg"
                alt="Ghita Essafi"
                width={300}
                height={340}
                priority
                className="h-[340px] w-full rounded-[20px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Bento: Background + Side-by-side AI Assistant */}
        <section id="ask-me" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Experience & Focus (2nd on mobile, 1st on desktop) */}
          <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
            <div className="flex-1 rounded-2xl border border-[#27272A] bg-[#111114] p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#FBCFE8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                {t.bento.experienceTitle}
              </h2>
              <div className="space-y-4">
                {t.bento.experienceItems.map((item) => (
                  <div
                    key={item.role}
                    className="border-l border-[#27272A] pl-3.5"
                  >
                    <p className="text-sm font-medium text-white">
                      {item.role}
                    </p>
                    <p className="font-mono text-xs text-[#FBCFE8]/80">
                      {item.place}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#27272A] bg-[#111114] p-5">
              <h3 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#FBCFE8]">
                {t.bento.focusTitle}
              </h3>
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {t.bento.focusItems.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="text-[#E11D48]">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive AI Assistant (1st on mobile, 2nd on desktop) */}
          <div className="order-1 flex flex-col lg:order-2 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                {t.bento.assistantHeading}{" "}
                <span className="font-serif italic font-normal text-[#FBCFE8]">
                  ({t.bento.assistantEyebrow})
                </span>
              </h2>
              <p className="text-xs text-zinc-400">{t.bento.assistantSub}</p>
            </div>
            <div className="flex-1">
              <Chat lang={lang} />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#27272A] pb-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.projects.heading}
            </h2>
            <span className="font-mono text-xs text-[#FBCFE8]">
              {t.projects.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.projects.items.map((project, idx) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111114] p-4 transition-colors duration-150 hover:border-[#FBCFE8]/50 sm:p-5"
              >
                <div>
                  <ProjectPreview
                    images={project.images}
                    title={project.title}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-zinc-500">
                        0{idx + 1}
                      </span>
                      <h3
                        translate="no"
                        className="notranslate text-lg font-semibold text-white"
                      >
                        {project.title}
                      </h3>
                      {project.badge && (
                        <span className="rounded-full border border-[#FBCFE8]/30 bg-[#FBCFE8]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FBCFE8]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-xs font-medium text-[#FBCFE8]">
                      {project.liveHref && (
                        <a
                          href={project.liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {t.projects.live}
                        </a>
                      )}
                      {project.githubHref && (
                        <a
                          href={project.githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {t.projects.github}
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#27272A] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Hackathons & Open Source */}
          <div className="pt-1">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#FBCFE8]">
              {t.projects.moreTitle}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {t.projects.moreItems.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111114] p-4 transition-colors hover:border-[#FBCFE8]/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="font-mono text-xs text-zinc-500">
                          {item.subtitle}
                        </p>
                      </div>
                      {item.githubHref && (
                        <a
                          href={item.githubHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-xs font-medium text-[#FBCFE8] hover:underline"
                        >
                          {t.projects.github}
                        </a>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#27272A] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-[#27272A] pb-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.skills.heading}
            </h2>
            <span className="font-mono text-xs text-[#FBCFE8]">
              {t.skills.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.skills.groups.map((group) => (
              <div
                key={group.category}
                className="space-y-2.5 rounded-2xl border border-[#27272A] bg-[#111114] p-4"
              >
                <h3 className="text-sm font-semibold text-[#FBCFE8]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="flex flex-col justify-between gap-5 rounded-2xl border border-[#27272A] bg-[#111114] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#FBCFE8]">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.contact.heading}
            </h2>
            <p className="font-mono text-xs text-zinc-400">
              ghitaessafi550@gmail.com
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href="mailto:ghitaessafi550@gmail.com"
              className="rounded-full bg-[#E11D48] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#be123c]"
            >
              {t.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-full border border-[#27272A] bg-[#09090B] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-[#FBCFE8] hover:text-white"
            >
              {copied ? t.contact.copied : t.contact.copyEmail}
            </button>
            <a
              href="https://www.linkedin.com/in/ghitaessafi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#27272A] bg-[#09090B] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-[#FBCFE8] hover:text-white"
            >
              {t.contact.linkedin}
            </a>
            <a
              href="https://github.com/codebyghita"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#27272A] bg-[#09090B] px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-[#FBCFE8] hover:text-white"
            >
              {t.contact.github}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#27272A] py-6">
        <div className="mx-auto max-w-[1120px] px-5 text-xs text-zinc-500 sm:px-6">
          {t.footer}
        </div>
      </footer>
    </div>
  );
}
