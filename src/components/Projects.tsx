"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ShieldCheck, ArrowUpRight, Award, Lock, Cpu } from "lucide-react";
import { TiltCard } from "./TiltCard";

interface Project {
  title: string;
  category: "Software" | "Embedded" | "Intelligent Systems";
  image?: string;
  imageAlt?: string;
  problem: string;
  features: string[];
  tech: string[];
  achievement: string;
  impact: string;
  github?: string;
  confidentialityNote?: string;
  demo?: string;
  certificateUrl?: string;
  certificateLabel?: string;
  patentNote?: string;
  badge?: string;
  color: string;
  glowColor: string;
}

export const Projects: React.FC = () => {
  const projectsList: Project[] = [
    {
      title: "Hand Gesture Vocalizer (HGV)",
      category: "Intelligent Systems",
      image: "/projects/hgv-showcase.jpg",
      imageAlt: "Hand Gesture Vocalizer V1.0 to V3.0 showcase at NITI Aayog",
      problem: "Over 63 million individuals in India (including 5 million children) suffer from deafness and muteness. While sign language exists, it is not widely understood, making day-to-day communication with the general public incredibly difficult.",
      features: [
        "Reads gestural movements through flexible flex sensors and an MPU6050 gyroscope/accelerometer to recognize complex hand movements.",
        "Translates recognized physical gesture sequences into clear, synthetic speech outputs via TTS and DFPlayer Mini audio playback.",
        "Engineered across three progressive iterations: V1.0 (Arduino Uno R3 prototype), V2.0 (Arduino Uno R3 with improved recognition accuracy), and V3.0 (compact Arduino Nano with DFPlayer Mini and an increased number of flex sensors)."
      ],
      tech: ["Arduino Nano", "Arduino Uno R3", "DFPlayer Mini", "Flex Sensors", "MPU6050 IMU", "Signal Fusion", "C++"],
      achievement: "Showcased at National Technology Week 2023 in Delhi, backed by Atal Innovation Mission, NITI Aayog",
      impact: "Empowers deaf and mute individuals to communicate naturally and fluidly with everyone, bridging the physical language gap",
      confidentialityNote: "Source Code Unavailable (GOI Confidentiality NDA)",
      badge: "National Tech Week Selection",
      color: "hover:border-brand-cyan/30",
      glowColor: "rgba(0, 245, 255, 0.05)",
    },
    {
      title: "AquaSense: IoT Smart Water Diagnostics System",
      category: "Intelligent Systems",
      image: "/projects/aquasense.jpg",
      imageAlt: "AquaSense ESP32 smart water flow sensors, motorized valve, and telemetry dashboard",
      problem: "Water scarcity and inefficient usage in shared environments (hostels, apartments, institutions) lead to tank overflows, unexpected shortages, and excessive wastage due to a total lack of real-time monitoring and consumption awareness.",
      features: [
        "Deploys dedicated flow sensors to independently track and analyze real-time water consumption across multiple usage sections (kitchens, bathrooms, drinking points, utility lines).",
        "Tracks time-series storage tank levels and input supply availability, ensuring that resource usage remains dynamically aligned with available capacity.",
        "Employs an ESP32/ESP8266 microcontroller to collect, process, and stream multi-area water telemetry.",
        "Integrates a servo-controlled valve mechanism with manual regulation and dynamic Auto Mode flow adjustment to prevent overflows."
      ],
      tech: ["ESP32 / ESP8266", "Embedded C++", "Flow Telemetry", "Servo-Valves", "Real-time Dashboards"],
      achievement: "Provides real-time multi-area water intelligence and automated smart suggestions based on consumption pattern analysis",
      impact: "Transforms traditional resource management into a data-driven, highly optimized, and sustainable self-balancing water system",
      patentNote: "Design Patent Applied & Utility Patent Applied — Currently in working stage for prototype development",
      github: "https://github.com/Krishmahajan334/AquaSense",
      certificateUrl: "/patents#aquasense-patents",
      certificateLabel: "Patent Status",
      badge: "Patent Applied",
      color: "hover:border-brand-purple/30",
      glowColor: "rgba(127, 90, 240, 0.05)",
    },
    {
      title: "Tagtrix — RFID-Controlled Shared Utility Controlling Device",
      category: "Intelligent Systems",
      image: "/projects/tagtrix-schematic.png",
      imageAlt: "Tagtrix RFID Access Control Circuit Schematic",
      problem: "Shared institutional resources like electricity and water lack secure, authorized access control in classrooms, labs, and plants, leading to unauthorized use and resource wastage.",
      features: [
        "Allows resource activation only upon scanning registered RFID tags to guarantee authorized use.",
        "Integrates a modular, scalable, and cost-effective design that smoothly fits existing industrial/institutional setups.",
        "Provides customized features like usage tracking, time-based access parameters, and individual user accountability."
      ],
      tech: ["RFID Telemetry", "Embedded C++", "Microcontrollers", "Relay Actuators", "Usage Tracking"],
      achievement: "Granted Indian Design Patent (Design No. 482393-001, Serial No. 258943, Class 10-05) for RFID-Controlled Shared Utility Controlling Device",
      impact: "Reduces unauthorized resource access and prevents wasteful electricity and water consumption",
      github: "https://github.com/Krishmahajan334/Tagtrix",
      certificateUrl: "/patents#tagtrix-design-patent",
      certificateLabel: "Design Patent",
      badge: "Design Patent Granted",
      color: "hover:border-brand-cyan/30",
      glowColor: "rgba(0, 245, 255, 0.05)",
    },
    {
      title: "A1 Tax Consultant — Client Web Platform",
      category: "Software",
      image: "/projects/a1-tax-consultant.png",
      imageAlt: "A1 Tax Consultant Website Hero Banner",
      problem: "Local tax, GST, and licensing consultancies often lack a fast, mobile-first digital presence with structured service discovery and direct client lead generation.",
      features: [
        "Engineered a responsive multi-page web platform covering GST, ITR, FSSAI, Company Incorporation, and business licensing services.",
        "Integrated direct WhatsApp consultation CTAs, interactive service inquiry prompts, and streamlined contact/confirmation flows.",
        "Implemented local SEO optimization with structured JSON-LD (AccountingService) schema, canonical URLs, and XML sitemaps."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "JSON-LD SEO", "Netlify"],
      achievement: "Delivered end-to-end client production website with structured local SEO and conversion-focused UI",
      impact: "Streamlines client inquiries and showcases 11+ tax & compliance services online 24/7",
      github: "https://github.com/Krishmahajan334/a1-tax-consultant",
      demo: "https://a1taxconsultant.netlify.app/",
      badge: "Client Work",
      color: "hover:border-brand-green/30",
      glowColor: "rgba(29, 205, 159, 0.05)",
    },
    {
      title: "Life Protector on Roads",
      category: "Intelligent Systems",
      problem: "High-density transit networks suffer from fatal accidents, with 75% of casualties occurring due to improper or delayed emergency response services (police, rescue, hospitals) after severe vehicular collisions.",
      features: [
        "Integrates an Arduino Uno, GSM SIM800C, GPS 6MV2, MPU6050 gyroscope, and shock sensors to construct an edge telemetry warning array.",
        "Autonomous Collision Safeguard: features an interactive safe-verification system that prompts 'Are you safe?' upon detecting a high-G impact.",
        "Automated Alert Dispatch: if the driver responds 'No' or does not answer within a critical window, it automatically dispatches emergency messages with real-time GPS locations.",
        "Extensively tested by crashing scaled remote-control models in simulated roll-overs, front, side, and rear impacts at different speeds."
      ],
      tech: ["Arduino Uno", "GSM SIM800C", "GPS 6MV2", "MPU6050 IMU", "Shock Sensors", "C++ Firmware"],
      achievement: "Selected and backed with ₹1,00,000 national funding support under the INSPIRE MANAK innovation scheme",
      impact: "Saves lives by guaranteeing instantaneous, autonomous dispatch of GPS coordinates to medical teams and police, bypassing bystander delays",
      confidentialityNote: "Source Code Unavailable (INSPIRE MANAK NDA)",
      badge: "INSPIRE MANAK Awarded",
      color: "hover:border-brand-green/30",
      glowColor: "rgba(29, 205, 159, 0.05)",
    }
  ];

  // High-performance pointer tracking relative to card bounding coordinates
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section id="projects" className="relative w-full py-20 md:py-32 bg-[#050816] px-6 overflow-hidden">
      
      {/* Visual Ambient glow in background */}
      <div className="hidden md:block absolute top-[30%] left-[-10%] w-[450px] h-[450px] bg-brand-cyan/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="hidden md:block absolute bottom-[30%] right-[-10%] w-[450px] h-[450px] bg-brand-purple/5 blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-2 mb-3 text-xs font-semibold tracking-widest text-brand-green uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Applied Engineering Portfolio</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-4">
            Featured <span className="shimmer-text-cyan font-extrabold">Technology Products</span>
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto text-base font-light">
            Sleek intelligent systems, responsive automation frameworks, and firmware architectures engineered from the ground up.
          </p>
        </div>

        {/* Project Cases Grid with Cybernetic Vertical Separator */}
        <div className="relative">
          {/* Futuristic vertical separator line between columns (large screens) */}
          <div className="hidden lg:block absolute left-1/2 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 z-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00F5FF] animate-pulse" />
            <div className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-purple shadow-[0_0_8px_#7F5AF0] animate-pulse" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 relative z-10">
            {projectsList.map((project) => (
              <TiltCard key={project.title} className="h-full">
                <div
                  onMouseMove={handleMouseMove}
                  className={`group relative rounded-2xl border border-white/10 hover:border-brand-cyan/35 bg-gradient-to-br from-[#0c102b]/60 to-[#05081c]/70 hover:from-[#0f153a]/80 hover:to-[#080d28]/90 shadow-[0_15px_35px_rgba(0,0,0,0.6)] backdrop-blur-[3px] overflow-hidden transition-all duration-500 flex flex-col justify-between h-full ${project.color} hover:shadow-[0_0_30px_rgba(0,245,255,0.08)]`}
                >
                
                {/* 1. Core Card Coordinate Spotlight Glare */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                  style={{
                    background: `radial-gradient(350px circle at var(--x, 100px) var(--y, 100px), ${project.glowColor}, transparent)`,
                  }}
                />

                {/* 2. Raycast-style Coordinate Glowing Border */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none"
                  style={{
                    background: `radial-gradient(300px circle at var(--x, 100px) var(--y, 100px), rgba(255, 255, 255, 0.08), transparent)`,
                    maskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
                    WebkitMaskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
                    maskComposite: "exclude",
                    WebkitMaskComposite: "xor",
                    padding: "1px",
                  }}
                />
              
                {/* Project Banner Image or Cybernetic Header */}
                <div className="relative w-full h-44 bg-[#02040a] border-b border-white/5 flex items-center justify-center overflow-hidden z-10">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:16px_16px]" />
                      <div className="relative z-10 flex flex-col items-center gap-2 text-brand-cyan/30 group-hover:text-brand-cyan/60 transition-colors">
                        <Cpu className="w-8 h-8" />
                      </div>
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03050e] via-[#03050e]/20 to-transparent pointer-events-none" />

                  {/* Absolute Badge elements */}
                  <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 z-10">
                    <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm border border-white/10 text-[9px] font-bold tracking-widest text-white uppercase font-heading">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm border border-brand-cyan/30 text-[9px] font-bold tracking-widest text-brand-cyan uppercase font-heading">
                        {project.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Specs Info details */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 text-left relative z-10">
                  
                  {/* Product Header */}
                  <div>
                    <h3 className="text-2xl font-heading font-extrabold text-white mb-4 tracking-tight group-hover:text-brand-cyan transition-colors">
                      {project.title}
                    </h3>

                    {/* Problem Statement Card */}
                    <div className="mb-6">
                      <p className="text-[9px] font-bold text-brand-cyan tracking-widest font-heading mb-1.5 uppercase flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-cyan" />
                        <span>PROBLEM METRIC</span>
                      </p>
                      <p className="text-gray-300 text-sm font-light leading-relaxed italic border-l border-brand-cyan/25 pl-3.5">
                        &ldquo;{project.problem}&rdquo;
                      </p>
                    </div>

                    {/* Architecture features lists */}
                    <div className="mb-6">
                      <p className="text-[9px] font-bold text-gray-500 tracking-widest font-heading mb-2.5 uppercase">
                        KEY PRODUCT ARCHITECTURE
                      </p>
                      <ul className="space-y-2">
                        {project.features.map((feat, fIdx) => (
                          <li key={fIdx} className="text-xs text-gray-400 flex items-start gap-2.5 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-green mt-1.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Metrics Achievements Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 my-6 border-y border-white/5">
                      <div>
                        <p className="text-[8px] font-heading font-bold text-gray-500 tracking-widest uppercase mb-1">ACHIEVEMENT</p>
                        <p className="text-white text-xs font-semibold leading-tight">{project.achievement}</p>
                      </div>
                      <div>
                        <p className="text-[8px] font-heading font-bold text-gray-500 tracking-widest uppercase mb-1">SYSTEM IMPACT</p>
                        <p className="text-brand-green text-xs font-semibold leading-tight">{project.impact}</p>
                      </div>
                    </div>

                    {project.patentNote && (
                      <div className="mb-6 px-3.5 py-2.5 rounded-xl bg-brand-purple/10 border border-brand-purple/25 text-xs text-purple-200 flex items-start gap-2 leading-relaxed">
                        <Award className="w-4 h-4 text-brand-purple shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white font-semibold">Patent Note:</strong> {project.patentNote}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Badges footer links */}
                  <div>
                    {/* Tech tag elements */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] text-gray-400 font-heading font-bold uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links Source action */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-4 border-t border-white/5">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wider font-heading group/link"
                        >
                          <svg className="w-4 h-4 group-hover/link:rotate-12 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                          <span>Source Code</span>
                        </a>
                      ) : project.confidentialityNote ? (
                        <span className="flex items-center gap-2 text-xs font-bold text-amber-400/90 uppercase tracking-wider font-heading">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>{project.confidentialityNote}</span>
                        </span>
                      ) : null}

                      {project.certificateUrl && (
                        <a
                          href={project.certificateUrl}
                          className="flex items-center gap-1.5 text-xs font-bold text-brand-green hover:text-white transition-colors uppercase tracking-wider font-heading group/cert"
                        >
                          <Award className="w-4 h-4 group-hover/cert:scale-110 transition-transform" />
                          <span>{project.certificateLabel || "Certificate"}</span>
                        </a>
                      )}
                      
                      {(project.demo || project.github) && (
                        <a
                          href={project.demo || project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-bold text-brand-cyan hover:text-white transition-colors uppercase tracking-wider font-heading ml-auto group/live"
                        >
                          <span>{project.demo ? "Live Site" : "Case Study"}</span>
                          <ArrowUpRight className="w-4 h-4 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            </TiltCard>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};
