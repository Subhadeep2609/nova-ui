import { motion } from "framer-motion";

export default function Section({
  children,
  className = "",
  ...props
}) {
  return (
    <motion.section
      {...props}   // 🔴 THIS IS REQUIRED
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
