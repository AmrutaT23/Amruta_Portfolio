import { useEffect,useRef } from "react"
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import AboutSection from "./components/AboutSection"
import ProjectSection from "./components/ProjectSection"
import ContactSection from "./components/ContactSection"
import Skills from "./components/Skills"

export default function App() {
  const headerRef = useRef();


  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.refresh();

    return()=>{
      ScrollTrigger.getAll().forEach((trigger)=> trigger.kill())
    }
  })
  return (
    <>
      <Header ref={headerRef}/>
      <HeroSection/>
      
      <Skills/>
      <ProjectSection/>
      <AboutSection/>
      <ContactSection headerRef={headerRef}/>
      
    </>
  )
}