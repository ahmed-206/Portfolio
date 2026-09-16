"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black overflow-hidden"
    >
      <motion.p
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  className="
    absolute
    top-[35%]

    /* mobile */
    left-1/2
    -translate-x-1/2
    text-center

    /* desktop */
    md:top-[22%]
    md:left-[20%]
    md:translate-x-0
    md:text-left

    z-30
    text-white
    text-sm
    sm:text-lg
    md:text-2xl
    tracking-[0.15em]
    font-medium
    whitespace-nowrap
  "
>
  HI, I&apos;M
</motion.p>

      {/* MAIN HERO */}
      <div className="relative w-full h-screen flex items-center justify-center">
        {/* BIG TEXT */}
        <h1
          className="
    absolute
    z-10
    text-white
    font-bold
    leading-none
    tracking-[-0.05em]
    select-none
    mb-30
    /* smaller on mobile */
    text-[24vw]
    sm:text-[22vw]
    md:text-[24vw]
    lg:text-[20vw]
  "
        >
          AHMED
        </h1>

       
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="
            absolute
            z-20
            bottom-0
            w-[95vw]
            sm:w-[80vw]
            md:w-[65vw]
            lg:w-[52vw]
            xl:w-[45vw]
            max-w-212.5
          "
        >
          <Image
            src="/profile.png"
            alt="Ahmed"
            width={1200}
            height={1200}
            priority
            className="w-full h-auto object-contain"
          />
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.p
  initial={{ opacity: 0, x: 15 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="
    absolute
    top-[52%]

    /* mobile */
    left-1/2
    -translate-x-1/2
    text-center

    /* desktop */
    md:top-[60%]
    md:left-auto
    md:right-[17%]
    md:translate-x-0
    md:text-left

    z-30
    text-white
    text-[15px]
    sm:text-xs
    md:text-base
    font-medium
    whitespace-nowrap
   
  "
>
  Make your ideas a reality
</motion.p>
      </div>

      {/* BOTTOM CONTENT */}
      <div
        className="
          absolute
          bottom-3
          left-1/2
          -translate-x-1/2
          z-30
          text-center
          w-full
          px-4
        "
      >
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            text-main
            font-extrabold
            leading-none
            tracking-[-0.04em]
            text-[9vw]
            sm:text-[9vw]
            md:text-[7vw]
            lg:text-[5vw]
          "
        >
          WEB DEVELOPER
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="
            mt-2
            text-white/70
            text-[9px]
            sm:text-xs
            md:text-sm
            leading-relaxed
            max-w-175
            mx-auto
          "
        >
          I build fast, interactive, and visually engaging web applications
          using
          <br className="hidden md:block" />
          React, Next.js & Node.js, with a strong background in graphic design.
        </motion.p>
      </div>
    </section>
  );
}
