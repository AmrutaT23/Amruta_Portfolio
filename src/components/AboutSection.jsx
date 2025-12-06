import React, { useRef, useEffect, useState } from "react";
import person from "../assets/person11.png";
import "../CSS/AboutSection.css";
import resume from "../assets/Resume_Amruta_Thakare.pdf"

const AboutSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="mainDiv bg-black relative overflow-hidden min-h-screen"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-3 h-3 bg-gray-500 rounded-full animate-float-slow"></div>
        <div className="absolute top-40 left-1/4 w-4 h-4 bg-gray-400 rounded-full animate-float-medium"></div>
        <div className="absolute top-60 right-1/3 w-2 h-2 bg-gray-600 rounded-full animate-float-fast"></div>
        <div className="absolute bottom-40 left-1/3 w-3 h-3 bg-gray-500 rounded-full animate-float-slow"></div>
        <div className="absolute bottom-60 right-1/4 w-4 h-4 bg-gray-400 rounded-full animate-float-medium"></div>
        <div className="absolute top-1/2 right-20 w-5 h-5 bg-white rounded-full animate-pulse-slow"></div>
        <div className="absolute top-32 right-40 w-2 h-2 bg-gray-500 rounded-full animate-float-fast"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12 flex flex-col lg:flex-row items-center gap-10">
        <div
          className={`textLogoDiv flex-1 transition-all duration-1000 ease-out ${
            isVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-12"
          }`}
        >
          <div
            ref={headingRef}
            className="mb-6 flex flex-col gap-4 transition-all duration-1000 ease-out"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              About Me
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-purple-400 to-pink-300 rounded-full"></div>
          </div>

          <p
            style={{ marginTop: "30px", lineHeight: "1.8" }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed"
          >
            Hi, I'm <span className="text-white font-semibold">Amruta</span>, a
            Frontend Developer focused on speed, polish, and performance. I
            craft responsive, user-friendly web interfaces using modern tools
            like
            <span className="text-cyan-400 font-semibold"> React</span>,
            <span className="text-cyan-400 font-semibold"> Tailwind CSS</span>,
            and
            <span className="text-cyan-400 font-semibold"> JavaScript</span>.
            Whether it's a landing page, a full-scale web app, or something in
            between, I'm all about clean code, fast delivery, and seamless user
            experiences.
          </p>
          <a
            href={resume}
            download
            className="w-24 text-white items-center mt-6 block px-4 py-2 rounded-lg 
             bg-gradient-to-r from-violet-600 to-violet-400 font-bold 
             transition-all duration-300 transform hover:scale-105 
             hover:from-violet-500 hover:to-violet-300 shadow-md hover:shadow-violet-400/50"
          >
            Resume
          </a>
        </div>

        <div
          className={`imageDiv flex-1 flex justify-center lg:justify-end transition-all duration-1000 ease-out relative ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          }`}
        >
          <div className="absolute bottom-0 w-[90%] h-32 bg-gradient-to-t from-black via-black/60 to-transparent rounded-b-[180px] blur-2xl"></div>
          <img
            src={person}
            alt="Developer profile"
            className="w-56 sm:w-72 md:w-80 lg:w-[420px] object-cover rounded-b-[180px] shadow-2xl"
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes float-medium {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-30px);
          }
        }
        @keyframes float-fast {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 8s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
