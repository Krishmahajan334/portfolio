"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, FlaskConical, Layers, BookOpen, GraduationCap, ArrowRight, Mail, Star, Heart, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StorySummary } from "./StorySummary";

interface TimelineEvent {
  year: string;
  location: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  galleryId?: string;
  thumbnailUrl?: string;
  color: string;
  accent: string;
}

export const About: React.FC = () => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: "2018",
      location: "Chenani, Jammu & Kashmir",
      title: "The Genesis of Curiosity",
      subtitle: "Kendriya Vidyalaya Chenani — Class 7",
      description: "Krish's journey of applied scientific exploration began in Jammu & Kashmir. Drawn by a deep curiosity to understand the inner workings of the physical world, he spent after-school hours dismantling toys, constructing basic circuitry, and establishing an experimental workshop in his room. In the same year, he competed in Vidyarthi Vigyan Manthan (VVM)—India's national science talent search examination—securing an exceptional regional selection at a very young age, which caught the eye of educators who nurtured his potential.",
      icon: <Sparkles className="w-5 h-5" />,
      badge: "VVM Talent Search Selection",
      color: "border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan shadow-[0_0_20px_rgba(0,245,255,0.05)]",
      accent: "bg-brand-cyan",
    },
    {
      year: "2019",
      location: "Jammu Region",
      title: "Scientific Foundations",
      subtitle: "NCSC Biology & Water Reclamation",
      description: "Under the mentorship of dedicated science teachers, Krish designed an environmental engineering project titled 'Using Algae Chlamydomonas to Retreat Water'. Utilizing microalgae to reclaim and clean wastewater, the research system achieved 2nd Prize in the National Children's Science Congress (NCSC). This regional breakthrough sparked a lifelong determination to design technologies that solve real-world community challenges on a national scale.",
      icon: <FlaskConical className="w-5 h-5" />,
      badge: "NCSC Regional 2nd Prize",
      color: "border-brand-green/20 bg-brand-green/5 text-brand-green shadow-[0_0_20px_rgba(29,205,159,0.05)]",
      accent: "bg-brand-green",
    },
    {
      year: "2020 - 2021",
      location: "Jammu & Kashmir",
      title: "The COVID Prototyping Surge",
      subtitle: "INSPIRE MANAK Award & Smart Firmware Prototyping",
      description: "When the pandemic locked down classrooms, Krish converted his bedroom into a full-time hardware-software prototyping lab. Building and testing firmware continuously, he designed 'Life Protector on Roads'—an intelligent traffic accident-prevention architecture—which won selection and ₹1,00,000 in INSPIRE MANAK funding support. Alongside it, he engineered the earliest conceptual software models and sensors interface for his assistive communication project, the 'Hand Gesture Vocalizer'.",
      icon: <Layers className="w-5 h-5" />,
      badge: "₹1,00,000 Funding Backing",
      color: "border-brand-purple/20 bg-brand-purple/5 text-brand-purple shadow-[0_0_20px_rgba(127,90,240,0.05)]",
      accent: "bg-brand-purple",
    },
    {
      year: "2022",
      location: "Bangalore & Ahmedabad",
      title: "Record-Breaking Open Nationals",
      subtitle: "30th National Children's Science Congress",
      description: "Entering the NCSC arena, Krish achieved First Prize and National selection at KV DRDO Bengaluru. He advanced to the highly competitive Open Nationals/International level at SAL Education Campus, Ahmedabad, organized by GUJCOST, DST, and NCSTC. Honored as an official 'Child Scientist', he etched his name in KVS history as the first student from the entire KVS Jammu Region to reach the Open Nationals in NCSC history.",
      icon: <BookOpen className="w-5 h-5" />,
      badge: "Open Nationals Child Scientist",
      galleryId: "ncsc",
      color: "border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan shadow-[0_0_20px_rgba(0,245,255,0.05)]",
      accent: "bg-brand-cyan",
    },
    {
      year: "2023",
      location: "Pragati Maidan, New Delhi",
      title: "National Tech Showcases",
      subtitle: "AIM NITI Aayog Showcase & Youth Co:Lab by UNDP",
      description: "Following selections in the ATL Marathon and ranking in the Top 36 teams nationally in Youth Co:Lab by UNDP, Krish was invited by the Atal Innovation Mission, NITI Aayog, to showcase his 'Hand Gesture Vocalizer' (HGV) at National Technology Week 2023 in Delhi. Presenting among the country's elite selected innovators directly to national leaders and delegates, he was recognized as a Junior Scientist associated with the Ministry of Science & Technology.",
      icon: <GraduationCap className="w-5 h-5" />,
      badge: "NITI Aayog National Technology Week Showcase",
      galleryId: "niti-aayog",
      thumbnailUrl: "/gallery/niti-aayog/pmKrish.jpg",
      color: "border-brand-green/20 bg-brand-green/5 text-brand-green shadow-[0_0_20px_rgba(29,205,159,0.05)]",
      accent: "bg-brand-green",
    },
    {
      year: "2024 - 2028",
      location: "DKTE Society's Institute, Maharashtra",
      title: "Modern CS Architect & Builder",
      subtitle: "B.Tech Computer Science & Engineering",
      description: "Now pursuing his B.Tech in CSE (maintaining an 8.6 CGPA), Krish is translating his robust physics prototyping roots and research mindset into next-generation intelligent systems, multithreaded automation pipelines, and full-stack software. During this period, he also co-invented and received an Indian Design Patent (Design No. 482393-001) for Tagtrix, an RFID-Controlled Shared Utility Controlling Device. His trajectory is that of a future tech founder and engineer: designing elegant, scalable, and human-centered digital experiences that solve real-world problems.",
      icon: <Star className="w-5 h-5" />,
      badge: "Research & Systems Architecture Focus",
      color: "border-brand-purple/20 bg-brand-purple/5 text-brand-purple shadow-[0_0_20px_rgba(127,90,240,0.05)]",
      accent: "bg-brand-purple",
    },
  ];

  return (
    <section id="about" className="relative w-full py-20 md:py-32 bg-[#050816] px-6 overflow-hidden">
      {/* Background radial glow */}
      <div className="hidden md:block absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="hidden md:block absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/5 blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        <StorySummary />

        <div className="overflow-hidden w-full">
          {/* Cinematic Narrative Storyline Timeline */}
          <div className="relative max-w-4xl mx-auto pl-8 md:pl-16">
                
                {/* Main Glowing Connector Vertical Track */}
                <div className="absolute left-[15px] md:left-[31px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-cyan/40 via-brand-purple/20 to-brand-green/40 pointer-events-none" />

                {/* Narrative Chapters Loop */}
                <div className="space-y-16 md:space-y-24">
                  {timelineEvents.map((event, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
                      className="relative flex flex-col items-start gap-4 text-left"
                    >
                      
                      {/* Glowing Node Connector Bullet */}
                      <div className="absolute -left-[33px] md:-left-[49px] top-1.5 w-6 h-6 md:w-8 md:h-8 rounded-full border border-white/10 bg-[#050816] flex justify-center items-center z-20 shadow-[0_0_15px_rgba(0,245,255,0.1)]">
                        <div className={`w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full ${event.accent} animate-pulse`} />
                      </div>

                      {/* Chapter Date & Location Row */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-3.5 py-1 rounded-full text-xs font-heading font-extrabold bg-white/5 border border-white/10 text-white tracking-wider">
                          {event.year}
                        </span>
                        <span className="text-xs text-gray-500 font-heading tracking-widest uppercase">
                          {event.location}
                        </span>
                      </div>

                      {/* Chapter Content Card (Premium Glassmorphism Card) */}
                      <div className={`w-full rounded-2xl border p-6 md:p-8 ${event.color} backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04] group`}>
                        
                        {/* Badge & Icon header */}
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-white border border-white/10 group-hover:border-white/20 transition-colors">
                              {event.icon}
                            </div>
                            <div>
                              <h4 className="text-xl md:text-2xl font-heading font-extrabold text-white tracking-tight leading-tight">
                                {event.title}
                              </h4>
                              <p className="text-sm text-gray-400 font-sans font-medium mt-0.5">
                                {event.subtitle}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Featured Image (if any) */}
                        {event.thumbnailUrl && (
                          <div className="w-full h-48 md:h-64 lg:h-72 relative rounded-xl overflow-hidden mb-6 border border-white/10 shadow-lg group-hover:border-brand-cyan/30 transition-all duration-500">
                            <Image
                              src={event.thumbnailUrl}
                              alt={event.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                              sizes="(max-width: 768px) 100vw, 800px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/60 via-transparent to-transparent" />
                          </div>
                        )}

                        {/* Narration Description */}
                        <p className="text-gray-300 font-sans font-light text-base md:text-lg leading-relaxed">
                          {event.description}
                        </p>

                        {/* Chapter Highlights Badge & Gallery */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          {event.badge && (
                            <span className="px-3 py-1 rounded-lg text-[10px] sm:text-xs font-heading font-bold uppercase tracking-wider bg-white/5 border border-white/5 text-gray-400 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
                              {event.badge}
                            </span>
                          )}
                          
                          <div className="flex items-center gap-2">
                            {event.galleryId && (
                              <Link href={`/gallery/${event.galleryId}`} className="px-4 py-1.5 rounded-lg text-[10px] sm:text-xs font-heading font-bold uppercase tracking-wider bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan flex items-center gap-2 hover:bg-brand-cyan hover:text-black hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all duration-300">
                                <ImageIcon className="w-3.5 h-3.5" />
                                View Gallery
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>

                    </motion.div>
                  ))}
                </div>

          </div>
        </div>

        {/* Futuristic Future-Oriented Conclusion Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-24 md:mt-32 max-w-4xl mx-auto p-8 md:p-12 rounded-3xl border border-brand-green/20 bg-gradient-to-r from-brand-cyan/5 via-brand-purple/5 to-brand-green/5 backdrop-blur-md shadow-[0_0_50px_rgba(29,205,159,0.06)] relative overflow-hidden text-center flex flex-col items-center gap-6"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/10 rounded-full blur-2xl pointer-events-none" />
          
          <Heart className="w-8 h-8 text-brand-green animate-pulse" />

          <h4 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
            The Vision Ahead
          </h4>

          <p className="text-gray-300 font-sans font-light text-base sm:text-lg leading-relaxed max-w-2xl">
            My final objective is not just to write code, but to synthesize intelligent software, emerging hardware paradigms, and human-centered design to solve critical issues. I am committed to continuous experimentation, collaborative research, and building tech-driven products that deliver a meaningful, high-performance impact on human lives.
          </p>
        </motion.div>

      </div>
    </section>
  );
};
