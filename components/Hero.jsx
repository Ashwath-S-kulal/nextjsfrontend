'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MessageSquare,
  Terminal,
  Sparkles,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import { portfolio } from '@/data/portfolio';
import { fadeUp, staggerContainer } from '@/lib/animations';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [consoleCommand, setConsoleCommand] = useState('');
  const [consoleOutput, setConsoleOutput] = useState('');
  const [isTypingCmd, setIsTypingCmd] = useState(true);
  const [step, setStep] = useState(0);

  // Cycle animated roles
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolio.roles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  // Terminal simulated execution sequence: first display cmd command, then display its out below
  useEffect(() => {
    const terminalScripts = [
      { cmd: 'npx create-next-app@latest', out: 'Next.js 15 App Architecture initialized' },
      { cmd: 'npm run build', out: '✓ Optimized production build generated' },
      { cmd: 'connect --db mongodb+srv://cluster.prod', out: 'MongoDB Atlas Connected (Operational)' },
      { cmd: 'deploy --target production', out: 'Deployed to Global Edge Network [Vercel]' },
    ];

    let isCancelled = false;

    const runScript = async () => {
      if (isCancelled) return;
      const current = terminalScripts[step % terminalScripts.length];

      // Reset for new command run
      setConsoleCommand('');
      setConsoleOutput('');
      setIsTypingCmd(true);

      // 1. First display the cmd command with typing effect
      for (let i = 0; i <= current.cmd.length; i++) {
        if (isCancelled) return;
        setConsoleCommand(current.cmd.substring(0, i));
        await new Promise((r) => setTimeout(r, 38));
      }

      setIsTypingCmd(false);

      // Small pause before output appears
      await new Promise((r) => setTimeout(r, 260));
      if (isCancelled) return;

      // 2. Display their out below
      setConsoleOutput(current.out);

      // Display both command and output together for comfortable reading
      await new Promise((r) => setTimeout(r, 2400));
      if (isCancelled) return;

      setStep((prev) => prev + 1);
    };

    runScript();

    return () => {
      isCancelled = true;
    };
  }, [step]);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center pt-24 pb-14 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Hero Copy & CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}


            {/* Main Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-3xl sm:text-5xl lg:text-6xl pt-8 md:pt-10 font-bold tracking-tight text-white leading-[1.1] font-heading"
            >
              Hi, I&apos;m{' '}
              <span className="text-white">
                {portfolio.name}
              </span>
              .
            </motion.h1>

            {/* Animated Dynamic Role Subtitle */}
            <motion.div
              variants={fadeUp}
              className="mt-2 sm:mt-3 h-10 sm:h-12 flex items-center overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(4px)' }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight font-heading text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400 inline-block drop-shadow-[0_2px_12px_rgba(255,255,255,0.08)]"
                >
                  {portfolio.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Bio paragraph */}
            <motion.p
              variants={fadeUp}
              className="mt-3.5 text-xs sm:text-sm text-text-secondary leading-relaxed max-w-xl"
            >
              {portfolio.bio}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-6 flex items-center gap-2"
            >
              <span className="font-mono text-[11px] text-text-muted mr-1.5 uppercase tracking-wider">
                PROFILES:
              </span>

              {/* GitHub */}
              <a
                href={portfolio.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.75 2.45 3.32 1.75.1-.73.39-1.22.7-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.02 0 4.33-2.63 5.28-5.14 5.56.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>

              {/* TakeUForward */}
              <a
                href="https://takeuforward.org/profile/ashwath_s_kulal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TakeUForward Profile"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFwVMD4ysuYAKTQRxFT9dceSIJV4-Pvskr76U1lmxJWw&s"
                  className="h-5 w-5 object-contain"
                  alt="TakeUForward"
                />
              </a>

              {/* LeetCode */}
              <a
                href="https://leetcode.com/u/ashwath_s_kulal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#FFA116] transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.607L9.36 7.77l4.135-4.206c.54-.54.54-1.414.003-1.955A1.37 1.37 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382H10.617z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={portfolio.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#0A66C2] transition-colors duration-150 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.74H4.96V9.18h2.97v9.56ZM6.45 7.87a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.87h-2.96v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.49V9.18h2.84v1.31h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.58 1.98 3.58 4.56v5.23Z" />
                </svg>
              </a>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid grid-cols-3 gap-4 pt-5 border-t border-white/10 w-full max-w-lg"
            >
              {portfolio.stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="border-l border-white/10 pl-3.5">
                  <div className="text-xl sm:text-2xl font-bold font-mono text-text-primary">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Unique Multi-layer Interactive Developer Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center w-full"
          >
            {/* Free-Standing Unboxed Portrait & Interactive Terminal */}
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] flex flex-col items-center">

              {/* Free-Standing Cutout Photo (No Card Box!) */}
              <div className="relative w-full aspect-[5/5] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]">
                <Image
                  src={portfolio.profileImage}
                  alt={`${portfolio.name} - ${portfolio.title}`}
                  fill
                  className="object-contain object-bottom hover:scale-105 transition-transform duration-700 ease-out drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>

              {/* Standalone Sleek Live Terminal Console (Directly below, no card container) */}
              <div className="w-full mt-1 p-2.5 sm:p-3 rounded-2xl bg-[#09090b]/80 border border-white/10 font-mono text-[10px] leading-relaxed backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/5 text-[9px] text-text-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-1 text-zinc-400 font-mono">bash ~ portfolio</span>
                  </div>
                  <span className="text-emerald-400 font-bold tracking-wider text-[8.5px]">● LIVE</span>
                </div>

                {/* 1. First display the cmd command */}
                <div className="flex items-center gap-1.5 text-text-primary truncate">
                  <span className="text-emerald-400 font-bold">➜</span>
                  <span className="text-zinc-200 font-medium">{consoleCommand}</span>
                  {isTypingCmd && <span className="w-1.5 h-3 bg-emerald-400 inline-block animate-pulse" />}
                </div>

                {/* 2. Then display their out below */}
                {consoleOutput ? (
                  <motion.div
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-emerald-400/90 text-[9.5px] truncate pl-3 pt-0.5 flex items-center gap-1 font-mono"
                  >
                    <span className="text-emerald-500/70">↳</span>
                    <span>{consoleOutput}</span>
                  </motion.div>
                ) : (
                  <div className="h-[15px]" />
                )}
              </div>

            </div>
          </motion.div>



        </div>


      </div>
    </section>
  );
}
