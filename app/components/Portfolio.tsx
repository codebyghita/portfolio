"use client";
import { useState } from "react";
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
  featured: boolean;
};

const CONTENT: Record<
  Lang,
  {
    nav: {
      projects: string;
      askMe: string;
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
    projects: {
      eyebrow: string;
      heading: string;
      live: string;
      github: string;
      items: ProjectItem[];
    };
    askMe: { eyebrow: string; heading: string };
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
      projects: "Projects",
      askMe: "Ask me",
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
    projects: {
      eyebrow: "Projects",
      heading: "Selected work",
      live: "Live →",
      github: "GitHub →",
      items: [
        {
          title: "Portfolio AI chatbot",
          badge: "Featured",
          description:
            "Full-stack AI assistant built with Next.js App Router, TypeScript, and the Gemini API. Sends the full conversation history on every turn for contextual memory, keeps the API key strictly on the server route, and handles offline, timeout, and rate-limit states cleanly.",
          tags: ["Next.js", "React", "TypeScript", "Gemini API"],
          images: ["/project/chatbot.png"],
          liveHref: "#ask-me",
          githubHref: "https://github.com/codebyghita/portfolio",
          featured: true,
        },
        {
          title: "Velya, WhatsApp AI agent",
          badge: "In production",
          description:
            "End-to-end conversational AI agent deployed in production for QuestRides. Orchestrated with n8n workflows, OpenAI models, conversational memory, and webhooks to automate 24/7 customer support on WhatsApp with response times under 2 seconds.",
          tags: ["n8n", "OpenAI API", "WhatsApp", "Webhooks"],
          images: ["/project/myworkflow.png"],
          featured: false,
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
          featured: false,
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
          featured: false,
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
          featured: false,
        },
      ],
    },
    askMe: {
      eyebrow: "AI Assistant",
      heading: "Ask my assistant",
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
      projects: "Projets",
      askMe: "Assistant",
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
    projects: {
      eyebrow: "Projets",
      heading: "Réalisations",
      live: "Voir →",
      github: "GitHub →",
      items: [
        {
          title: "Portfolio AI chatbot",
          badge: "En vedette",
          description:
            "Assistant IA full-stack développé avec Next.js App Router, TypeScript et l'API Gemini. Envoie l'historique complet à chaque requête pour garder le contexte, sécurise la clé API côté serveur et gère les erreurs réseau et délais.",
          tags: ["Next.js", "React", "TypeScript", "Gemini API"],
          images: ["/project/chatbot.png"],
          liveHref: "#ask-me",
          githubHref: "https://github.com/codebyghita/portfolio",
          featured: true,
        },
        {
          title: "Velya, WhatsApp AI agent",
          badge: "En production",
          description:
            "Agent conversationnel IA déployé en production pour QuestRides. Orchestré via des workflows n8n, modèles OpenAI, mémoire de conversation et webhooks pour automatiser le support client 24/7 sur WhatsApp en moins de 2 secondes.",
          tags: ["n8n", "OpenAI API", "WhatsApp", "Webhooks"],
          images: ["/project/myworkflow.png"],
          featured: false,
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
          featured: false,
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
          featured: false,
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
          featured: false,
        },
      ],
    },
    askMe: {
      eyebrow: "Assistant IA",
      heading: "Posez vos questions",
    },
    skills: {
      eyebrow: "Compétences",
      heading: "Stack & Savoir-faire",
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
    <div className="group relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-pink-300/20 bg-[#0B0B0F]">
      <Image
        src={current}
        alt={`${title} preview ${index + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, 540px"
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
            className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-pink-300/30 bg-[#0B0B0F]/80 px-2.5 py-1 text-xs text-white opacity-85 backdrop-blur transition-opacity hover:border-[#F472B6] hover:opacity-100"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % images.length)}
            aria-label="Next screenshot"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-pink-300/30 bg-[#0B0B0F]/80 px-2.5 py-1 text-xs text-white opacity-85 backdrop-blur transition-opacity hover:border-[#F472B6] hover:opacity-100"
          >
            ›
          </button>
          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-[#0B0B0F]/75 px-2.5 py-1 backdrop-blur">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Screenshot ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-[#F472B6]" : "w-1.5 bg-zinc-500"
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
  const t = CONTENT[lang];

  function handleCopyEmail() {
    navigator.clipboard.writeText("ghitaessafi550@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#0B0B0F] bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.16),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(225,29,72,0.12),transparent_50%)] text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-pink-300/15 bg-[#0B0B0F]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-white"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F472B6]" />
            Ghita Essafi
          </a>

          <nav className="flex items-center gap-4 sm:gap-6">
            <a
              href="#projects"
              className="hidden text-sm text-zinc-300 transition-colors hover:text-pink-300 sm:inline"
            >
              {t.nav.projects}
            </a>
            <a
              href="#ask-me"
              className="text-sm text-zinc-300 transition-colors hover:text-pink-300"
            >
              {t.nav.askMe}
            </a>
            <a
              href="#skills"
              className="hidden text-sm text-zinc-300 transition-colors hover:text-pink-300 sm:inline"
            >
              {t.nav.skills}
            </a>
            <a
              href="#contact"
              className="hidden text-sm text-zinc-300 transition-colors hover:text-pink-300 sm:inline"
            >
              {t.nav.contact}
            </a>

            {/* Language toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="rounded-full border border-pink-300/25 bg-[#16121A] px-3 py-1 text-xs font-medium text-pink-200 transition-colors hover:border-[#F472B6] hover:text-white"
              aria-label="Switch language"
            >
              {lang === "en" ? "FR" : "EN"}
            </button>

            <a
              href="/cv-ghita.pdf"
              download
              className="rounded-full bg-gradient-to-r from-[#E11D48] to-[#F472B6] px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {t.nav.cv}
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-[#16121A] px-3.5 py-1.5 text-xs font-medium text-pink-200">
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              {t.hero.status}
            </div>

            <div className="space-y-3">
              <h1 className="bg-gradient-to-r from-white via-pink-100 to-[#F472B6] bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                Ghita Essafi
              </h1>
              <p className="text-xl font-medium text-pink-100">
                {t.hero.title}
              </p>
              <p className="max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                {t.hero.bio}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/cv-ghita.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gradient-to-r from-[#E11D48] to-[#F472B6] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(244,114,182,0.3)] transition-opacity hover:opacity-90"
              >
                {t.hero.viewCv}
              </a>
              <a
                href="/cv-ghita.pdf"
                download="Ghita-Essafi-CV.pdf"
                className="rounded-full border border-pink-300/25 bg-[#16121A] px-6 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:border-[#F472B6] hover:text-white"
              >
                {t.hero.downloadCv}
              </a>
              <a
                href="https://github.com/codebyghita"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-300/25 bg-[#16121A] px-6 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:border-[#F472B6] hover:text-white"
              >
                {t.hero.github}
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-[360px] overflow-hidden rounded-[28px] border border-[#F472B6]/50 bg-[#16121A] p-1.5 shadow-[0_0_40px_rgba(244,114,182,0.25)]">
              <Image
                src="/ghita.jpeg"
                alt="Ghita Essafi"
                width={360}
                height={440}
                priority
                className="h-[430px] w-full rounded-[22px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 md:py-24">
          <div className="mb-10 space-y-2">
            <span className="inline-block rounded-full border border-pink-300/25 bg-pink-500/10 px-3 py-1 text-xs font-medium text-[#F472B6]">
              {t.projects.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight">
              {t.projects.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.projects.items.map((project) => (
              <article
                key={project.title}
                className={`flex flex-col justify-between rounded-3xl border border-pink-300/20 bg-[#16121A]/90 p-6 transition-all duration-150 hover:border-[#F472B6] hover:shadow-[0_0_32px_rgba(244,114,182,0.18)] ${
                  project.featured ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  <ProjectPreview images={project.images} title={project.title} />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <h3
                        translate="no"
                        className="notranslate text-xl font-semibold"
                      >
                        {project.title}
                      </h3>
                      {project.badge && (
                        <span className="rounded-full border border-[#F472B6]/40 bg-[#F472B6]/10 px-2.5 py-0.5 text-xs font-medium text-[#FBCFE8]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium text-[#F472B6]">
                      {project.liveHref && (
                        <a href={project.liveHref} className="hover:underline">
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

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-pink-300/15 bg-[#0B0B0F]/70 px-3 py-1 text-xs text-[#FBCFE8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Ask my assistant */}
        <section id="ask-me" className="py-16 md:py-24">
          <div className="mb-10 space-y-2">
            <span className="inline-block rounded-full border border-pink-300/25 bg-pink-500/10 px-3 py-1 text-xs font-medium text-[#F472B6]">
              {t.askMe.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight">
              {t.askMe.heading}
            </h2>
          </div>

          <Chat lang={lang} />
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 md:py-24">
          <div className="mb-10 space-y-2">
            <span className="inline-block rounded-full border border-pink-300/25 bg-pink-500/10 px-3 py-1 text-xs font-medium text-[#F472B6]">
              {t.skills.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight">
              {t.skills.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {t.skills.groups.map((group) => (
              <div
                key={group.category}
                className="space-y-3 rounded-3xl border border-pink-300/15 bg-[#16121A]/80 p-6"
              >
                <h3 className="text-base font-semibold text-pink-100">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-pink-300/20 bg-[#0B0B0F]/70 px-3.5 py-1.5 text-xs text-pink-100/90"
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
        <section id="contact" className="py-16 md:py-24">
          <div className="space-y-6 rounded-3xl border border-pink-300/20 bg-[#16121A]/90 p-8 sm:p-12">
            <span className="inline-block rounded-full border border-pink-300/25 bg-pink-500/10 px-3 py-1 text-xs font-medium text-[#F472B6]">
              {t.contact.eyebrow}
            </span>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {t.contact.heading}
            </h2>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:ghitaessafi550@gmail.com"
                className="rounded-full bg-gradient-to-r from-[#E11D48] to-[#F472B6] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {t.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-pink-300/25 bg-[#0B0B0F]/60 px-6 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:border-[#F472B6] hover:text-white"
              >
                {copied ? t.contact.copied : t.contact.copyEmail}
              </button>
              <a
                href="https://www.linkedin.com/in/ghitaessafi"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-300/25 bg-[#0B0B0F]/60 px-6 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:border-[#F472B6] hover:text-white"
              >
                {t.contact.linkedin}
              </a>
              <a
                href="https://github.com/codebyghita"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pink-300/25 bg-[#0B0B0F]/60 px-6 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:border-[#F472B6] hover:text-white"
              >
                {t.contact.github}
              </a>
            </div>
            <p className="text-xs text-pink-200/70">
              ghitaessafi550@gmail.com
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-pink-300/15 py-8">
        <div className="mx-auto max-w-[1120px] px-6 text-xs text-pink-200/60">
          {t.footer}
        </div>
      </footer>
    </div>
  );
}
