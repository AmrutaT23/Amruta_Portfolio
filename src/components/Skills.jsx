import { useRef } from "react";
import { FaHtml5, FaCss3, FaReact, FaJava, FaGithub } from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiFigma,
  SiJquery,
} from "react-icons/si";
import { motion, useInView } from "framer-motion";

const Skills = () => {
  const textLogoRef = useRef(null);
  const headingRef = useRef(null);
  const titleLineRef = useRef(null)

  const headingInView = useInView(headingRef, { once: true });
  const skillsInView = useInView(textLogoRef, { once: true });

  const technologies = [
    { name: "HTML", icon: <FaHtml5 className="text-[#E34F26]" /> },
    { name: "CSS", icon: <FaCss3 className="text-[#1572B6]" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
    { name: "React", icon: <FaReact className="text-[#61DAFB]" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#38B2AC]" /> },
    { name: "Java", icon: <FaJava className="text-[#007396]" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
    { name: "Github", icon: <FaGithub className="text-white" /> },
    { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" /> },
    { name: "JQuery", icon: <SiJquery className="text-blue-600" /> },
  ];

  const duplicatedTechs = [...technologies, ...technologies, ...technologies];
  

  return (
    <section className="w-full min-h-[400px] bg-gradient-to-b from-black via-white/3 to-black">
      {/* Heading */}
      <motion.h2
        ref={headingRef}
        initial={{ opacity: 0, y: 50 }}
        animate={headingInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl lg:text-5xl font-bold text-white text-center mt-8"
      >
        Core Skills
        <div
          className="h-1 bg-gradient-to-r from-purple-400 to-pink-300 mx-auto mt-5 rounded-full"
          style={{ width: "8%", opacity: 1 }}
        />
      </motion.h2>

      {/* Skills Row */}
      <motion.div
        ref={textLogoRef}
        initial={{ opacity: 0, y: 50 }}
        animate={skillsInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.2 }}
        className=" 
             overflow-hidden 
             relative 
             w-[90%] sm:w-[85%] md:w-[90%] lg:w-[95%] xl:w-[95%] 
             flex-1 
             flex flex-col space-y-1 
             mt-12 
             justify-center items-center 
             min-h-[208px] 
             mx-auto"
      >
        {/* Scrolling Track */}
        <div className="flex gap-4 lg:gap-6 animate-scroll-left">
          {duplicatedTechs.map((tech, index) => (
            <div key={`${tech.name}-${index}`} className="group flex-shrink-0">
              <div
                className={`relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 
                                flex items-center justify-center 
                                rounded-2xl border border-white/70 
                                bg-black/40 backdrop-blur-md 
                                shadow-lg transition-all duration-300 
                                group-hover:scale-110 group-hover:shadow-2xl cursor-pointer`}
              >
                <span className="text-xl sm:text-2xl lg:text-3xl">
                  {tech.icon}
                </span>

                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                  <span className="text-xs font-semibold text-white bg-black/90 px-3 py-1 rounded-full shadow-lg">
                    {tech.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute mb-[20px] inset-y-0 left-0 w-16 bg-gradient-to-r from-[#9a74cf0b] to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#a87de409] to-transparent pointer-events-none"></div>
      </motion.div>

      {/* Scroll Animation */}
      <style jsx>
        {`
          @keyframes scroll-left {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-scroll-left {
            animation: scroll-left 70s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Skills;
