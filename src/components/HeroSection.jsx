import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import image from "../assets/unnamed.png";

const HeroSection = () => {
  return (
    <section className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">
      {/* left section */}
      <div className="z-40 xl:mb-0 mb-[20%]">
        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-4xl md:text-5xl lg:text-5xl font-bold z-10 mb-6"
        >
          Hi, I'm Amruta <br />I am a{" "}
          <span className="text-purple-400">
            <Typewriter
              words={["Frontend Developer", "UI Designer", "React Developer"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.8,
            duration: 1.5,
          }}
          className="text-xl md:text-1xl lg:text-1xl text-purple-200 max-w-2xl"
        >
          I specialize in building responsive, high-performing websites with
          modern technologies. My goal is to turn ideas into elegant digital
          experiences that are fast, intuitive, and visually striking.
        </motion.p>
      </div>

      {/* right section */}
      {/* <div className="w-[30%] h-[70%] border border-black bg-black/20 backdrop-blur-md rounded-lg overflow-hidden flex items-center justify-center">
        <img
          src={image}
          alt="Front Image"
          className="h-[90%] w-full object-contain"
        />
      </div> */}
    </section>
  );
};

export default HeroSection;
