"use client";

import React, { useEffect } from "react";

export const CyberGrid: React.FC = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="cyber-grid-container">
      <div className="cyber-grid" />
      <div className="cyber-torch-leak" />
    </div>
  );
};

