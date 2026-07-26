import { useState, useEffect, useRef } from "react";

export default function FadeInSection({ children }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(function () {
    const observer = new IntersectionObserver(
      function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting === true) {
            setIsVisible(true);
          }
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current !== null) {
      observer.observe(sectionRef.current);
    }

    return function cleanup() {
      observer.disconnect();
    };
  }, []);

  let sectionClass = "transition-all duration-700 ease-out ";
  if (isVisible === true) {
    sectionClass = sectionClass + "opacity-100 translate-y-0";
  } else {
    sectionClass = sectionClass + "opacity-0 translate-y-6";
  }

  return (
    <div ref={sectionRef} className={sectionClass}>
      {children}
    </div>
  );
}