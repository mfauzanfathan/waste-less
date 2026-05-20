"use client"

import { motion } from "framer-motion"

export default function Glow() {
  return (
    <>
      {/* Top Glow */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-[-200px]
          left-[-150px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-emerald-300/20
          blur-[120px]
          pointer-events-none
        "
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-[-250px]
          right-[-150px]
          w-[600px]
          h-[600px]
          rounded-full
          bg-lime-200/20
          blur-[140px]
          pointer-events-none
        "
      />
    </>
  )
}