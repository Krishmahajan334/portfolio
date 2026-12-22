import React from "react";
import { CyberGrid } from "@/components/CyberGrid";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StorySummary } from "@/components/StorySummary";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Journey } from "@/components/Journey";
import { GithubStats } from "@/components/GithubStats";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CyberGrid />

      <Navbar />

      <main className="flex flex-col flex-grow w-full bg-[#050816] relative z-10">
        <Hero />
        <StorySummary showReadMore />
        <Skills />
        <Projects />
        <About />
        <Journey />
        <GithubStats />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
