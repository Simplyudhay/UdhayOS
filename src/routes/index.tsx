import { lazy, Suspense, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

import Preloader from "@/components/Preloader";
import Background from "@/components/Background";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import EasterEggs from "@/components/EasterEggs";
import Footer from "@/components/Footer";
import { profile } from "@/data/portfolio";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const Experience = lazy(() => import("@/components/Experience"));
const Skills = lazy(() => import("@/components/Skills"));
const Timeline = lazy(() => import("@/components/Timeline"));
const Achievements = lazy(() => import("@/components/Achievements"));
const Journal = lazy(() => import("@/components/Journal"));
const GitHubPanel = lazy(() => import("@/components/GitHubPanel"));
const Contact = lazy(() => import("@/components/Contact"));
const AIAssistant = lazy(() => import("@/components/AIAssistant"));

const TITLE = "Udhayakumar R — Software Engineer, AI Builder & Defence Researcher";
const DESCRIPTION =
  "UDHAY OS: the portfolio of Udhayakumar R — software engineer, AI builder and Defence Research Intern at the Ministry of Defence, India.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "Udhayakumar R, AI engineer, defence research, DevOps, React, portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://udhay.tech/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Udhayakumar R",
          jobTitle: "Software Engineer & Defence Research Intern",
          url: "https://udhay.tech/",
          email: "mailto:simplyudhay@gmail.com",
          address: { "@type": "PostalAddress", addressCountry: "IN", addressRegion: "Tamil Nadu" },
          sameAs: [
            "https://github.com/Simplyudhay",
            "https://www.linkedin.com/in/simplyudhay",
            "https://www.instagram.com/simplyudhay",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [booted, setBooted] = useState(false);
  useSmoothScroll(booted);

  return (
    <>
      <Preloader onDone={() => setBooted(true)} />
      <Background />
      <CustomCursor />
      <EasterEggs />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: booted ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <Header resume={profile.resume} />
        <main>
          <Hero />
          <About />
          <Projects />
          <Suspense fallback={<div className="h-40" />}>
            <Experience />
            <Skills />
            <Timeline />
            <Achievements />
            <Journal />
            <GitHubPanel />
            <Contact />
          </Suspense>
        </main>
        <Footer />
        {booted && (
          <Suspense fallback={null}>
            <AIAssistant />
          </Suspense>
        )}
      </motion.div>
    </>
  );
}
