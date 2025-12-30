import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Section from "./Section";

/* ------------------ Animations ------------------ */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

/* ------------------ Rotating Word ------------------ */
function RotatingWord() {
  const words = [
    "beautiful",
    "stunning",
    "modern",
    "elegant",
    "scalable",
    "polished",
    "delightful",
  ];

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = deleting ? 40 : 70;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(currentWord.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex === currentWord.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(currentWord.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex === 0) {
          setDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex]);

  return (
    <span className="text-emerald-400 inline-block min-w-[10ch]">
      {text}
    </span>
  );
}

/* ------------------ Hero ------------------ */
export default function Hero() {
  return (
    <Section
      id="home"
      className="relative pt-32 pb-32 px-6 overflow-hidden"
    >
      {/* Ambient background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-[-100px] left-1/2 -translate-x-1/2
                     w-[700px] h-[700px] bg-emerald-400/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute bottom-[-200px] right-[-200px]
                     w-[500px] h-[500px] bg-green-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-heading leading-tight"
          >
            Build <RotatingWord /> products
            <br /> faster than ever
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-8 text-gray-400 text-lg max-w-xl"
          >
            NovaUI is a modern design system and landing page
            framework that helps startups ship stunning products
            with speed, clarity, and confidence.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-8 py-4 text-lg"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline px-8 py-4 text-lg"
            >
              Live Demo
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Visual Stack */}
        <div className="relative h-[420px] sm:h-[520px]">
          
          <motion.img
            src="https://images.unsplash.com/photo-1557821552-17105176677c"
            alt="Dashboard"
            className="absolute top-0 left-1/2 -translate-x-1/2
                       w-[85%] rounded-2xl shadow-2xl"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          <motion.img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="Analytics"
            className="absolute bottom-[-30px] left-0
                       w-[55%] rounded-xl shadow-xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
            alt="Mobile view"
            className="absolute top-[60px] right-0
                       w-[40%] rounded-xl shadow-xl"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </Section>
  );
}
