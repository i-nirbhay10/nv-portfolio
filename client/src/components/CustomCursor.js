import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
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
          x: position.x - 10,
          y: position.y - 10,
          scale: isPointer ? 1.5 : 1,
          backgroundColor: isPointer ? "rgba(56, 189, 248, 0.4)" : "rgba(255, 255, 255, 0.3)"
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          backdropFilter: "blur(2px)",
          border: "1px solid rgba(255, 255, 255, 0.2)"
        }}
      />
      <motion.div
        className="custom-cursor-element"
        animate={{
          x: position.x - 2,
          y: position.y - 2,
        }}
        transition={{ type: "spring", damping: 40, stiffness: 400, mass: 0.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "4px",
          height: "4px",
          backgroundColor: "var(--primary)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10000
        }}
      />
      <style>{`
        .custom-cursor-element {
          display: block;
        }
        @media (max-width: 1024px) {
          .custom-cursor-element { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
