import { useEffect, useRef } from "react"

const ProjectSection = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const titleLineRef = useRef(null)
  const cardsRef = useRef(null)

  const aboutCards = [
    {
      id: 1,
      title: "AI Creators Platform",
      description: "An interactive web platform enabling creators to generate and manage AI-driven digital content.",
      skills: ["React", "NextJs", "Tailwind", "Gemini API"],
      icon: "🤖",
      
    },
    {
      id: 2,
      title: "EduTrack Portal",
      description: "A web-based portal facilitating seamless student-teacher interaction through online assignment submission, grading, and result tracking.",
      skills: ["HTML5/CSS3", "Javascript", "PHP"],
      icon: "📚",
      
    },
    {
      id: 3,
      title: "Online Diagnostic Lab Portal",
      description: "An online medical portal enabling patients to book tests, access reports, and manage health records seamlessly.",
      skills: ["HTML5/CSS3", "Javascript", "PHP"],
      icon: "🏥",
      
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      if (rect.top < windowHeight * 0.8) {
        if (titleRef.current) {
          titleRef.current.style.transition = 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1)'
          titleRef.current.style.opacity = '1'
          titleRef.current.style.transform = 'translateY(0)'
        }
        if (titleLineRef.current) {
          titleLineRef.current.style.transition = 'all 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s'
          titleLineRef.current.style.width = '100%'
          titleLineRef.current.style.opacity = '1'
        }
      }

      if (cardsRef.current && rect.top < windowHeight * 0.7) {
        const cards = cardsRef.current.querySelectorAll('.about-card')
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)'
            card.style.opacity = '1'
            card.style.transform = 'translateY(0) scale(1)'
          }, index * 150)
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about-section"
      className="relative py-16 bg-black overflow-hidden"
      // bg-gradient-to-b from-[#9a74cf50] to-black
    >
      {/* Enhanced decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-4 w-56 h-56 sm:w-72 sm:h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-12 right-4 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Section Title */}
      <div className="container mx-auto px-4 mb-12 sm:mb-16 relative z-10">
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-4 tracking-tight"
          style={{ opacity: 0, transform: 'translateY(100px)' }}
        >
          Projects
        </h2>
        <div
          ref={titleLineRef}
          className="h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto rounded-full max-w-xs"
          style={{ width: '0%', opacity: 0 }}
        />
      </div>

      {/* Enhanced Cards Grid */}
      <div ref={cardsRef} className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {aboutCards.map((card) => (
            <div
              key={card.id}
              className="about-card group relative rounded-2xl overflow-hidden 
                bg-white/3 backdrop-blur-sm
                border border-purple-500/20 hover:border-purple-500/50 
                hover:shadow-2xl hover:shadow-purple-500/30 
                transition-all duration-500 cursor-pointer
                hover:-translate-y-2"
              style={{
                opacity: 0,
                transform: 'translateY(50px) scale(0.95)',
              }}
            >
              {/* Top gradient border effect */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 to-pink-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10 p-6 sm:p-8">
                {/* Icon */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-4 sm:mb-6 shadow-lg shadow-purple-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-white group-hover:text-purple-300 transition-colors duration-300">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-slate-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base min-h-[80px]">
                  {card.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {card.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-purple-500/15 text-purple-300 rounded-full text-xs sm:text-sm font-medium border border-purple-500/30 hover:bg-purple-500/25 hover:border-purple-500/50 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Footer with button and status */}
                <div className="pt-4 border-t border-purple-500/20 flex items-center justify-between opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <a href="https://ai-creator-xi.vercel.app/" target="_blank" rel="noopener noreferrer">
                    <button className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-lg text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300">
                      View
                    </button>
                  </a>
                  
                  {/* <div className="flex items-center gap-1.5 text-gray-400 text-xs sm:text-sm">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <span>{card.status}</span>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection