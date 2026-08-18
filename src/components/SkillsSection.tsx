import { useEffect, useState } from "react";
import InteractiveGrid from "./InteractiveGrid";

const techStack = [
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26", color: "#E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/1572B6", color: "#1572B6" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#F7DF1E" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", color: "#3178C6" },
  { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#339933" },
  { name: "Express.js", icon: "https://cdn.simpleicons.org/express/FFFFFF", color: "#FFFFFF" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3FCF8E", color: "#3FCF8E" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", color: "#4169E1" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
  { name: "WordPress", icon: "https://cdn.simpleicons.org/wordpress/21759B", color: "#21759B" },
  { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify/7AB55C", color: "#7AB55C" },
  { name: "OpenAI", icon: "https://cdn.simpleicons.org/openai/10A37F", color: "#10A37F" },
  { name: "WhatsApp", icon: "https://cdn.simpleicons.org/whatsapp/25D366", color: "#25D366" },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/FFFFFF", color: "#FFFFFF" },
  { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify/00C7B7", color: "#00C7B7" },
];

const techImages = techStack.map((tech) => ({ src: tech.icon }));

export default function SkillsSection() {
  const [cols, setCols] = useState(6);
  const [rows, setRows] = useState(3);
  const [gap, setGap] = useState(14);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 480) {
        setCols(3);
        setRows(6);
        setGap(8);
      } else if (w < 768) {
        setCols(4);
        setRows(5);
        setGap(10);
      } else {
        setCols(6);
        setRows(3);
        setGap(14);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="skills" className="relative w-full min-h-[70vh] bg-black text-white px-4 sm:px-8 md:px-16 lg:px-24 py-16 overflow-hidden select-none border-t border-white/10">
      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto space-y-10">
        
        {/* Tag Label */}
        <div className="relative flex items-center justify-center gap-4 mb-2">
          <div className="w-10 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-mono font-medium">
            ✦ Core Competencies
          </span>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Headline */}
        <div className="text-center space-y-3">
          <h2
            className="font-black tracking-tight leading-none text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.1)]"
            style={{ fontSize: "clamp(32px, 5vw, 68px)" }}
          >
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Skills & Tech Stack
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-mono uppercase tracking-widest max-w-md mx-auto">
            {techStack.length} Technologies · Modern Tech Ecosystem
          </p>
        </div>

        {/* Interactive Grid Container (Desktop & Tablet) */}
        <div className="w-full max-w-4xl mx-auto min-h-[280px] sm:min-h-[380px] md:min-h-[420px]">
          <InteractiveGrid
            images={techImages}
            columns={cols}
            rows={rows}
            gap={gap}
            rounded={16}
            cardFill="rgba(15, 15, 20, 0.85)"
            cardBorder="rgba(255, 255, 255, 0.2)"
            shadow={false}
            glow={false}
            logoScale={4}
          />
        </div>

        {/* Mobile-Friendly Tech Badge List */}
        <div className="w-full max-w-4xl mx-auto grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-4 sm:hidden">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-zinc-900/80 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-5 h-5 object-contain"
                loading="lazy"
              />
              <span className="text-xs font-mono font-medium text-white/80 truncate">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
