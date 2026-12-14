import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setIsPointer(window.getComputedStyle(target).cursor === "pointer");
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="custom-cursor-element"
        animate={{
          x: position.x - 14,
          y: position.y - 14,
          scale: isPointer ? 1.55 : 1,
          borderColor: isPointer ? "rgba(255, 77, 45, 0.85)" : "rgba(244, 241, 234, 0.32)",
          backgroundColor: isPointer ? "rgba(255, 77, 45, 0.1)" : "transparent",
        }}
        transition={{ type: "spring", damping: 28, stiffness: 240, mass: 0.45 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          border: "1px solid rgba(244, 241, 234, 0.32)",
        }}
      />
      <motion.div
        className="custom-cursor-element"
        animate={{
          x: position.x - 2.5,
          y: position.y - 2.5,
          scale: isPointer ? 0.6 : 1,
        }}
        transition={{ type: "spring", damping: 42, stiffness: 450, mass: 0.18 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "5px",
          height: "5px",
          backgroundColor: "var(--primary)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />
      <style>{`
        .custom-cursor-element { display: block; }
        @media (max-width: 1024px), (pointer: coarse) {
          .custom-cursor-element { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
