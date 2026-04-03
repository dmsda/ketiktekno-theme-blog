"use client";
import { useEffect, useState } from "react";

export function ReadingProgressBar() {
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight) {
        setReadingProgress(Number((currentScrollY / scrollHeight).toFixed(3)) * 100);
      }
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <div className="fixed top-16 left-0 w-full h-[3px] bg-transparent z-[40] pointer-events-none">
      <div 
        className="h-full bg-accent transition-all duration-100 ease-linear" 
        style={{ width: `${readingProgress}%` }}
      />
    </div>
  );
}
