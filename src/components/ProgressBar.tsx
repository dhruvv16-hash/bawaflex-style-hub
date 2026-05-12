import { useEffect, useRef, useState } from "react";

interface ProgressBarProps {
  score: number;
  gradient: string;
}

export function ProgressBar({ score, gradient }: ProgressBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Slight delay before animating
            setTimeout(() => {
              setIsVisible(true);
            }, 120);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div className="h-1.5 flex-[2] overflow-hidden rounded-full bg-white/5" ref={domRef}>
      <div
        className="h-full rounded-full"
        style={{
          width: isVisible ? `${score}%` : "0%",
          background: gradient,
          transition: "width 1.6s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </div>
  );
}
