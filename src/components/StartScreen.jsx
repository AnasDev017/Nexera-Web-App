import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";
import "./StartScreen.css";

export default function StartScreen() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 5; // total 5 seconds
    const progressDuration = 3; // progress completes in 3s
    let startTime = null;

    const animate = (time) => {
      if (!startTime) startTime = time;
      const elapsed = (time - startTime) / 1000;

      // Progress bar logic
      if (elapsed <= progressDuration) {
        const pct = Math.min((elapsed / progressDuration) * 98, 98);
        setProgress(Math.floor(pct));
      }

      // Fade out at 4.5s
      if (elapsed >= 4.5 && elapsed < 4.6) {
        gsap.to(".nexera-text, .loading-text, .progress-bar, .dev-text", {
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
        });
      }

      // Navigate at 5s
      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        navigate("/home");
      }
    };

    requestAnimationFrame(animate);
  }, [navigate]);

  useEffect(() => {
    // NEXERA text animation
    gsap.fromTo(
      ".nexera-text",
      { opacity: 0, y: 40, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 2, ease: "power2.out" }
    );

    // Developer text animation
    gsap.fromTo(
      ".dev-text",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 2, delay: 1.5, ease: "power2.out" }
    );
  }, []);

  return (
    <div className="start-container">
      <motion.h1 className="nexera-text">NEXERA</motion.h1>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <motion.p
        className="loading-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Loading... {progress}%
      </motion.p>

      <p className="dev-text">Developed By AniT v1.0.1</p>
    </div>
  );
}
