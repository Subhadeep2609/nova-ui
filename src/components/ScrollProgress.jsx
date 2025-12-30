import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 opacity-80 bg-emerald-400/80 h-[2px]
                 origin-left
                 bg-gradient-to-r from-emerald-400 to-green-500
                 z-[9999]"
    />
  );
}
